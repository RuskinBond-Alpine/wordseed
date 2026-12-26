# Wordseed

A 3D dandelion of 1,334 English words and the older languages they grew from.

**[Open Wordseed](https://ruskinbond-alpine.github.io/wordseed/)**

[![The Wordseed dandelion, with language names such as Greek, Norse and Africa around its white seed head](docs/dandelion.jpg)](https://ruskinbond-alpine.github.io/wordseed/)

Each seed is a word. The closer you get to the centre, the older the language. Choose a word and a line of light runs out from its oldest known form, then its seed lifts off the head.

![The page for "dandelion", traced from a Proto-Indo-European word for tooth through Latin dens and Old French dent de lion](docs/word.jpg)

## How to use it

- **Turn and zoom:** drag to turn the head, then scroll or pinch to zoom in and read the words.
- **Pick a language:** choose a name on the dandelion to see the words that came through it.
- **Search:** look for a word, a meaning or a language.
- **Surprise me:** jumps to a word with a story behind it.
- **Word pages:** each shows the word's meaning, its path into English, words that share its root, and links to Merriam-Webster and Wiktionary.
- **Save and share:** keep words for later under Saved. They stay on your device.
- **Word of the day:** a new word with a story, on the opening screen.

On a phone, drag the word page up to read it and down to close it.

## What's inside

| Group | Words |
| --- | ---: |
| Latin | 176 |
| Greek | 159 |
| Old English | 123 |
| French | 95 |
| Arabic, Persian & Turkish | 82 |
| Dutch & German | 82 |
| Italian & Iberian | 82 |
| Norse | 78 |
| People & inventions | 71 |
| The Americas | 67 |
| South Asia | 66 |
| China & Japan | 56 |
| Eastern Europe | 41 |
| Malay & Pacific | 41 |
| Celtic | 40 |
| Hebrew & Near East | 39 |
| Africa | 36 |

## Run it on your computer

There is nothing to install or build. Download the repository, then start any simple web server in its folder. With Python:

```
python -m http.server 8000
```

Then open <http://localhost:8000>. The 3D library and fonts are included, so it works without an internet connection.

## Add a word

All the words are in [`words.js`](words.js). Add one line under its group's heading:

```
word|century|meaning|path|story
```

For example:

```
tea|17|A drink made by steeping dried leaves in hot water.|zh:chá=tea>nan:tê>ms:teh>nl:thee|Countries supplied by sea from Fujian mostly say tea.
```

- **Century:** when the word reached English. Use `0` for Old English, before about 1100.
- **Meaning:** what the word means today, in one short line.
- **Path:** the oldest form first, with steps separated by `>`. Each step is `language:form=meaning`, and the meaning of a step is optional.
- **Story:** one optional line.

The language codes and groups are listed at the top of the same file. Words whose paths share a step are linked as relatives. If a line has a mistake, such as an unknown language or a repeated word, a warning appears in the browser console.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `words.js` | The words, meanings, languages and groups |
| `app.js` | Reads the words, runs search and word pages, and draws the dandelion |
| `style.css` | Colours and layout |
| `fonts/`, `vendor/` | The fonts and the 3D library |
| `privacy.html`, `licences.html`, `text.css` | The privacy policy, open-source licences and their style |
| `app/` | The iPhone and iPad app ([how to build it](app/README.md)) |
| `docs/` | Pictures for this README |

The dandelion is drawn with [Three.js](https://threejs.org/). The fonts are Gentium Book Plus and Familjen Grotesk. If your device is set to reduce motion, the breeze and opening animation are turned off.

## How accurate is it?

Word histories are often debated. Dates here are approximate, sources can differ, and not every story has been checked line by line. Forms marked with a star (*) were never written down: linguists worked them out by comparing later languages. Use the dictionary links on each word page to check further.

## License

Wordseed is free to use, change and share under the [MIT License](LICENSE). Three.js and the fonts have their own licenses, listed in [`licences.html`](licences.html).
