// The parts of the iPhone app that a web page cannot do for itself. app.js uses them through window.wordseedNative.
import { LocalNotifications } from "@capacitor/local-notifications";
import { Preferences } from "@capacitor/preferences";
import { Share } from "@capacitor/share";

const KEY = "wordseed";
let queue = Promise.resolve(); // one change to the schedule at a time

async function allowed(ask) {
  let { display } = await LocalNotifications.checkPermissions();
  if (ask && display.startsWith("prompt")) ({ display } = await LocalNotifications.requestPermissions());
  return display === "granted";
}

async function replace(list) {
  const { notifications } = await LocalNotifications.getPending();
  if (notifications.length) await LocalNotifications.cancel({ notifications: notifications.map(({ id }) => ({ id })) });
  if (!list.length) return true;
  if (!await allowed(false)) return false; // scheduling would ask, and only the switch on the About page should do that
  await LocalNotifications.schedule({
    notifications: list.map(({ at, title, body, word }, i) => ({ id: i + 1, title, body, schedule: { at }, extra: { word } }))
  });
  return true;
}

window.wordseedNative = {
  allowed: ask => allowed(ask).catch(() => false),
  // iOS may clear a web view's own storage, so saved words are also kept in the app's preferences.
  // The answer is null when nothing was saved yet, and undefined when it could not be read.
  load: () => Preferences.get({ key: KEY }).then(r => r.value, () => undefined),
  save: value => { Preferences.set({ key: KEY, value }).catch(console.error); },
  share: ({ title, text, url }) => { Share.share({ title, text, url }).catch(() => { }); }, // closing the sheet counts as an error
  schedule: list => queue = queue.then(() => replace(list)).catch(err => { console.error(err); return false; }),
  onOpen: open => { LocalNotifications.addListener("localNotificationActionPerformed", ({ notification }) => open(notification.extra?.word ?? "")); }
};
