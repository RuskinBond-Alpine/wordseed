/*
  WORD DATA. Add a word by adding a line under a heading:

    word | century | path | story (optional)

  century : when the word reached English. 0 means Old English (before about 1100).
  path    : oldest step first, steps separated by ">", each  lang:form=meaning
  "## key" starts a group. Words whose paths share a step become cousins.
  A meaning only has to be written once per form.
*/

// code: [name, distance from the centre (0 = oldest, 1 = modern English)]
window.LANGS = {
  ine: ["Proto-Indo-European", 0.17], sem: ["Phoenician", 0.32], egy: ["Ancient Egyptian", 0.27],
  akk: ["Akkadian", 0.29], ave: ["Avestan", 0.34], peo: ["Old Persian", 0.36], sa: ["Sanskrit", 0.36],
  he: ["Hebrew", 0.38], gem: ["Proto-Germanic", 0.38], grc: ["Ancient Greek", 0.44], arc: ["Aramaic", 0.46],
  cel: ["Gaulish", 0.42], la: ["Latin", 0.52], zh: ["Chinese", 0.52], ta: ["Tamil", 0.55],
  fa: ["Persian", 0.56], ar: ["Arabic", 0.63], ang: ["Old English", 0.68], non: ["Old Norse", 0.68],
  ml: ["Medieval Latin", 0.68], fro: ["Old French", 0.76], goh: ["Old High German", 0.68],
  nah: ["Nahuatl", 0.64], tnq: ["Taíno", 0.64], qu: ["Quechua", 0.64], tup: ["Tupi", 0.64],
  alg: ["Algonquian", 0.68], iu: ["Inuit", 0.7], ms: ["Malay", 0.72], nan: ["Hokkien", 0.64],
  yue: ["Cantonese", 0.76], ja: ["Japanese", 0.76], tr: ["Turkish", 0.75], hi: ["Hindi/Urdu", 0.76],
  mr: ["Marathi", 0.76], sw: ["Swahili", 0.8], it: ["Italian", 0.82], es: ["Spanish", 0.84],
  pt: ["Portuguese", 0.84], ca: ["Catalan", 0.84], fr: ["French", 0.86], nl: ["Dutch", 0.84], de: ["German", 0.84],
  yi: ["Yiddish", 0.84], ga: ["Irish", 0.76], gd: ["Scottish Gaelic", 0.76], cy: ["Welsh", 0.76],
  ru: ["Russian", 0.8], cs: ["Czech", 0.8], hu: ["Hungarian", 0.8], pl: ["Polish", 0.8],
  sh: ["Serbo-Croatian", 0.76], fi: ["Finnish", 0.8], sv: ["Swedish", 0.84], no: ["Norwegian", 0.84],
  is: ["Icelandic", 0.8], enm: ["Middle English", 0.86], to: ["Tongan", 0.72], ty: ["Tahitian", 0.72],
  haw: ["Hawaiian", 0.76], mi: ["Māori", 0.74], aus: ["Aboriginal Australian", 0.7], tl: ["Tagalog", 0.76],
  afr: ["West African", 0.66], kg: ["Bantu", 0.66], khi: ["Khoekhoe", 0.66], af: ["Afrikaans", 0.86],
  nen: ["Nenets", 0.72], en: ["English", 0.8]
};

// key: [label, colour, one line about the group]
window.GROUPS = {
  latin: ["Latin", "#f08fae", "Carried by Roman roads, then by the Church, then by science."],
  greek: ["Greek", "#a39cf0", "Where English goes when it needs a word for an idea."],
  english: ["Old English", "#85cb98", "The words that were here first. Short, plain and used every day."],
  norse: ["Norse", "#7fb9f0", "Viking settlers left words, not only ruins."],
  french: ["French", "#eb98d8", "After 1066, the language of courts, kitchens and paperwork."],
  romance: ["Italian & Iberian", "#f8ab7c", "Music and money from Italy, sea words from Spain and Portugal."],
  arabic: ["Arabic, Persian & Turkish", "#f0bd55", "Trade routes and medieval science, often with al- still attached."],
  india: ["South Asia", "#f58d7e", "Some came on ancient spice routes, others through the British Raj."],
  asia: ["China & Japan", "#c592ee", "Tea came by sea. Emoji came by phone."],
  pacific: ["Malay & Pacific", "#66cbcb", "Picked up by sailors, island by island."],
  americas: ["The Americas", "#adc95f", "Names for foods, animals and storms that Europe had never seen."],
  africa: ["Africa", "#dda46a", "From the brickmakers of ancient Egypt to the plains of the south."],
  levant: ["Hebrew & Near East", "#93aedb", "Some of the oldest words that English still uses."],
  dutch: ["Dutch & German", "#f49a9a", "Ships, snacks and very long nouns."],
  celtic: ["Celtic", "#62caa6", "Few in number, and mostly about whiskey, weather and war."],
  east: ["Eastern Europe", "#8b9ff2", "Coaches, cravats and one famous vampire."],
  coined: ["People & inventions", "#c9a99b", "Named after someone, somewhere, or made up on the spot."]
};

// Each word links to the Merriam-Webster and Wiktionary pages of the same name. List a word here only if its origin is explained on another page.
window.SOURCE_PAGES = {
  "gung-ho": "gung ho", boondocks: "boondock", chilli: "chili", sabbath: "Sabbath",
  kaiser: "Kaiser", mesmerise: "mesmerize", whiskey: "whisky",
  arctic: "Arctic", cossack: "Cossack", "doppelgänger": "doppelganger", macrame: "macramé", mammon: "Mammon",
  parlour: "parlor", rottweiler: "Rottweiler", "shih tzu": "Shih Tzu", snafu: "SNAFU", stetson: "Stetson",
  "vicuña": "vicuna", wellington: "Wellington", zeppelin: "Zeppelin"
};

window.WORD_DATA = String.raw`
## latin
salary|14|ine:*sal-=salt>la:salarium=stipend, linked to salt>fro:salarie|You may hear that Roman soldiers were paid in salt. The link to salt is real, but no ancient source proves the story.
salad|14|ine:*sal->la:sal=salt>fro:salade=something salted|
sauce|14|ine:*sal->la:sal>la:salsa=salted things>fro:sauce|Spanish salsa is the same word.
sausage|15|ine:*sal->la:sal>la:salsicia=seasoned with salt>fro:saussiche|
muscle|14|ine:*muHs=mouse>la:musculus=little mouse>fr:muscle|A flexing biceps looked, to someone, like a mouse running under the skin.
candidate|17|ine:*kand-=to shine>la:candidus=bright white>la:candidatus=dressed in white|Romans running for office whitened their togas with chalk.
candid|17|ine:*kand->la:candidus|It meant white, then pure, then frank.
candle|0|ine:*kand->la:candela=a light>ang:candel|
companion|13|la:companio=someone you share bread with>fro:compaignon|Com is "with" and panis is "bread".
company|13|la:companio>fro:compagnie|
rival|16|la:rivus=stream>la:rivalis=one who shares a stream|Neighbours who drew water from the same stream had plenty to argue about.
calculate|16|la:calculus=pebble>la:calculare=to count with pebbles|
digit|14|la:digitus=finger or toe|
nice|13|la:nescius=ignorant>fro:nice=foolish|It moved from foolish to fussy to precise, and only then to pleasant.
villain|14|la:villa=country house>ml:villanus=farmhand>fro:vilain=peasant|Pure snobbery. A farm worker slowly turned into a scoundrel.
village|14|la:villa>fro:village|
trivial|15|la:trivium=where three roads meet>la:trivialis=commonplace|
cancel|14|la:cancelli=lattice bars>la:cancellare=to cross out>fro:canceler|Crossing out lines of text leaves a lattice pattern.
chancellor|11|la:cancelli>la:cancellarius=usher at the barrier>fro:chancelier|
sinister|15|la:sinister=on the left|
vaccine|18|la:vacca=cow>la:vaccinus=from a cow|Edward Jenner used cowpox to protect people from smallpox.
auspicious|16|la:auspex=watcher of birds>la:auspicium=omen|Roman priests read the future in the way birds flew.
pupil|14|la:pupa=doll or girl>la:pupilla=little doll>fro:pupille|Look into someone's eye and you see a tiny reflection of yourself.
library|14|la:liber=bark, then book>la:librarium=bookcase>fro:librairie|
ambition|14|la:ambire=to go around>la:ambitio=canvassing for votes>fro:ambition|
arena|17|la:harena=sand|Sand covered the floor to soak up the blood.
explode|16|la:explodere=to clap off the stage|Roman crowds clapped bad actors out of the theatre.
decimate|16|la:decimare=to take one in ten|
insult|16|la:insultare=to leap upon|
manure|14|la:manu operari=to work by hand>fro:manouvrer|It meant working the land before it meant what you put on it.
manoeuvre|18|la:manu operari>fr:manœuvre|
money|13|la:Moneta=a title of the goddess Juno>fro:moneie|Rome's mint stood beside the temple of Juno Moneta.
mint|0|la:Moneta>ang:mynet=coin|The place that makes coins. The herb is a different word.
street|0|la:strata=paved road>ang:stræt|
wine|0|la:vinum=wine>ang:win|
vinegar|14|la:vinum>fro:vinaigre=sour wine|
cheese|0|la:caseus=cheese>ang:cese|
peculiar|15|ine:*peḱu-=livestock>la:peculium=private property>la:peculiaris=one's own|Cattle were wealth. What was yours alone became what was odd about you.
pecuniary|16|ine:*peḱu->la:pecunia=money|
hospital|13|ine:*gʰostis=stranger or guest>la:hospes=host or guest>ml:hospitale=guest house>fro:hospital|
hotel|17|ine:*gʰostis>la:hospes>ml:hospitale>fr:hôtel|
hostile|16|ine:*gʰostis>la:hostis=enemy>la:hostilis|The same ancient word for a stranger gave us both hospitality and hostility.
capital|13|ine:*kaput=head>la:caput=head>la:capitalis=of the head|
captain|14|ine:*kaput>la:caput>la:capitaneus=chief>fro:capitaine|
chapter|13|ine:*kaput>la:caput>la:capitulum=little head>fro:chapitre|
cattle|13|ine:*kaput>la:caput>ml:capitale=property>fro:catel=property|Once it meant everything you owned. Your animals were most of it.
maternal|15|ine:*méh₂tēr=mother>la:mater=mother>la:maternus|
noun|14|ine:*h₁nómn̥=name>la:nomen=name>fro:nom|
courage|14|ine:*ḱerd-=heart>la:cor=heart>fro:corage|
pedal|17|ine:*pṓds=foot>la:pes=foot>la:pedalis=of the foot|
beef|13|ine:*gʷṓws=cow>la:bos=ox>fro:buef|English farmers kept the cow. Norman diners ate the beef.
video|20|ine:*weyd-=to see, to know>la:videre=to see|Video is Latin for "I see".
lettuce|13|ine:*ǵlákts=milk>la:lac=milk>la:lactuca=milky plant>fro:laitue|Snap a lettuce stem and it leaks white sap. Linguists still argue over how the Latin and Greek words for milk are related.
oval|16|ine:*h₂ōwyóm=egg>la:ovum=egg>ml:ovalis|
join|13|ine:*yewg-=to yoke together>la:iungere=to join>fro:joindre|
plant|0|la:planta=shoot, cutting>ang:plante|
dentist|18|ine:*h₃dónts=tooth>la:dens=tooth>fr:dentiste|
mussel|0|la:musculus>ang:muscle|The same Latin little mouse as muscle.
incandescent|18|ine:*kand->la:candere=to shine>la:incandescere=to glow|
derive|14|la:rivus>la:derivare=to draw off a stream>fro:deriver|
arrive|13|la:ripa=river bank>la:arripare=to come to shore>fro:ariver|You could once only arrive by water.
calculus|17|la:calx=limestone>la:calculus|
calcium|19|la:calx|
chalk|0|la:calx>ang:cealc|
digital|15|la:digitus>la:digitalis=of a finger|People counted on their fingers long before computers did.
cap|0|la:cappa=cloak>ang:cæppe|
chapel|13|la:cappa>ml:cappella=little cloak>fro:chapele|The first chapel was the shrine that kept the cloak of Saint Martin.
focus|17|la:focus=hearth|The astronomer Kepler borrowed the word for the burning point of a lens.
January|14|la:Ianus=god of doorways>la:Ianuarius=month of Janus|
September|0|ine:*septḿ̥=seven>la:septem=seven>la:September=seventh month|The Roman year once began in March.
October|0|ine:*oḱtṓw=eight>la:octo=eight>la:October=eighth month|
December|0|ine:*déḱm̥=ten>la:decem=ten>la:December=tenth month|
dean|14|la:decem>la:decanus=chief of ten>fro:deien|
dime|14|la:decem>la:decimus=tenth>fro:disme=tenth part|
janitor|16|la:ianua=door>la:ianitor=doorkeeper|
senate|13|la:senex=old man>la:senatus=council of elders>fro:senat|
senior|14|la:senex>la:senior=older|
sir|13|la:senex>la:senior>fro:sire=lord|
genius|14|la:genius=guardian spirit|You used to have a genius, not be one.
gladiator|15|la:gladius=sword>la:gladiator=swordsman|
gladiolus|16|la:gladius>la:gladiolus=little sword|Named for its blade-shaped leaves.
lunatic|13|la:luna=moon>la:lunaticus=moonstruck|
mile|0|la:mille=thousand>la:milia=thousands>ang:mil|A Roman mile was a thousand double paces.
million|14|la:mille>it:milione=big thousand>fro:milion|
millennium|17|la:mille>la:millennium=thousand years|
mob|17|la:mobile vulgus=fickle crowd|
moment|14|la:momentum=movement>fro:moment|
monster|13|la:monere=to warn>la:monstrum=omen>fro:monstre|A strange birth was taken as a warning from the gods.
monument|13|la:monere>la:monumentum=reminder|
navy|14|la:navis=ship>fro:navie=fleet|
navigate|16|la:navis>la:navigare=to sail|
nebula|17|la:nebula=mist|
onion|14|la:unio=large pearl, onion>fro:oignon|
pavilion|13|la:papilio=butterfly>fro:paveillon=tent|A big tent spreads like a pair of wings.
pastor|14|la:pastor=shepherd>fro:pastor|
pencil|14|la:penicillum=little tail, a brush>fro:pincel|A pencil was first a fine paintbrush.
penicillin|20|la:penicillum>la:Penicillium=brush-shaped mould|
pen|14|la:penna=feather>fro:penne|
plumber|14|la:plumbum=lead>la:plumbarius=lead worker>fro:plommier|Roman water pipes were made of lead.
plunge|14|la:plumbum>fro:plongier=to sink a lead weight|
precarious|17|la:prex=prayer>la:precarius=got by begging|
preposterous|16|la:praeposterus=back to front|
propaganda|18|la:propagare=to spread>la:propaganda=to be spread|From a committee of cardinals in charge of foreign missions.
quintessence|15|la:quinta essentia=fifth element>fro:quinte essence|After earth, air, fire and water, the stuff the stars were made of.
radical|14|la:radix=root>la:radicalis=of the root|
radish|0|la:radix>ang:rædic|
eradicate|15|la:radix>la:eradicare=to pull up by the root|
radius|16|la:radius=spoke, ray|
ray|14|la:radius>fro:rai|
rostrum|16|la:rostrum=beak|The speakers' platform in Rome was decorated with the beaks of captured ships.
scruple|14|la:scrupulus=small sharp stone>fro:scrupule|Like a pebble in the shoe of your conscience.
segregate|16|la:grex=flock>la:segregare=to set apart from the flock|
gregarious|17|la:grex>la:gregarius=of a flock|
egregious|16|la:grex>la:egregius=standing out from the flock|It was a compliment until people began using it sarcastically.
congregation|14|la:grex>la:congregare=to herd together>la:congregatio|
seminar|19|la:semen=seed>la:seminarium=seed bed>de:Seminar|
disseminate|17|la:semen>la:disseminare=to scatter seed|
stimulus|17|la:stimulus=goad|
subtle|14|la:subtilis=finely woven>fro:soutil|
supercilious|16|la:supercilium=eyebrow>la:superciliosus|Picture one raised eyebrow.
tandem|18|la:tandem=at length|A pun: at length was said of time, never of horses in a line.
text|14|la:texere=to weave>la:textus=something woven>fro:texte|
textile|17|la:texere>la:textilis=woven|
tissue|14|la:texere>fro:tissu=woven cloth|
urbane|16|la:urbs=city>la:urbanus=of the city|
suburb|14|la:urbs>la:suburbium=below the city>fro:suburbe|
vacuum|16|la:vacuus=empty>la:vacuum|
vegetable|15|la:vegetabilis=able to live and grow|
ventilate|15|ine:*h₂wéh₁n̥ts=wind>la:ventus=wind>la:ventilare=to fan|
vine|14|la:vinum>la:vinea=vineyard>fro:vigne|
virus|14|la:virus=poison, slime|
virtue|13|la:vir=man>la:virtus=manliness, courage>fro:vertu|
volume|14|la:volvere=to roll>la:volumen=scroll>fro:volume|Books were rolls before they had pages.
revolution|14|la:volvere>la:revolvere=to roll back>la:revolutio>fro:revolucion|
vote|15|la:votum=vow|
vulgar|14|la:vulgus=common people>la:vulgaris|
album|17|la:albus=white>la:album=white tablet|Roman public notices were written on whitened boards.
alibi|18|la:alibi=elsewhere|
alumnus|17|la:alumnus=foster child|
aquarium|19|la:aqua=water>la:aquarium|
bugle|14|la:bos>la:buculus=young ox>fro:bugle|The first bugles were ox horns.
circus|14|la:circus=ring|
circle|14|la:circus>la:circulus=little ring>fro:cercle|
coin|14|la:cuneus=wedge>fro:coing=wedge, die|The wedge-shaped die gave its name to the metal it stamped.
crescent|14|la:crescere=to grow>fro:creissant=growing|
curriculum|19|la:currere=to run>la:curriculum=racecourse|
current|13|la:currere>fro:corant=running|
delirium|16|la:lira=furrow>la:delirare=to leave the furrow>la:delirium|Picture an ox wandering off with the plough.
dexterity|16|la:dexter=on the right>la:dexteritas|
doctor|14|la:docere=to teach>la:doctor=teacher>fro:doctour|
forensic|17|la:forum=marketplace, court>la:forensis=of the forum|
grain|13|la:granum=grain>fro:grain|
garnet|14|la:granum>la:granatum=full of seeds>fro:grenat|The red stones look like pomegranate seeds.
pomegranate|14|la:granum>la:granatum>fro:pome grenate=seedy apple|
inoculate|15|la:oculus=eye>la:inoculare=to graft a bud|Gardeners did it before doctors.
investigate|16|la:vestigium=footprint>la:investigare=to track|
legend|14|la:legere=to read>ml:legenda=things to be read>fro:legende|
miracle|12|la:mirari=to wonder at>la:miraculum>fro:miracle|
canine|17|ine:*ḱwṓ=dog>la:canis=dog>la:caninus|
equinox|14|ine:*nókʷts=night>la:nox=night>la:aequinoctium=equal night|
nocturnal|15|la:nox>la:nocturnus>la:nocturnalis|
solar|15|ine:*sóh₂wl̥=sun>la:sol=sun>la:solaris|
century|16|ine:*ḱm̥tóm=hundred>la:centum=hundred>la:centuria=group of a hundred|
paternal|15|ine:*ph₂tḗr=father>la:pater=father>la:paternus|
patron|14|la:pater>la:patronus=protector>fro:patron|
fraternity|14|ine:*bʰréh₂tēr=brother>la:frater=brother>la:fraternitas>fro:fraternité|
lupus|14|ine:*wĺ̥kʷos=wolf>la:lupus=wolf|Doctors compared the sores to a wolf's bite.
regal|14|ine:*h₃rḗǵs=king>la:rex=king>la:regalis|
agriculture|15|ine:*h₂éǵros=field>la:ager=field>la:agricultura|
excerpt|15|ine:*kerp-=to pluck>la:carpere=to pluck>la:excerpere=to pluck out|
map|16|la:mappa=napkin>ml:mappa mundi=cloth of the world|
inch|0|la:uncia=twelfth part>ang:ynce|
ounce|14|la:uncia>fro:unce|Inch and ounce are one Latin word, borrowed twice.
wall|0|la:vallum=rampart>ang:weall|
kitchen|0|la:coquina=kitchen>ang:cycene|
lobster|0|la:locusta=locust>ang:loppestre|Probably. To the Romans, lobsters and locusts shared a name.

## greek
disaster|16|ine:*h₂stḗr=star>grc:astḗr=star>grc:ástron=star>la:astrum=star>it:disastro=ill-starred>fr:désastre|Bad luck was blamed on badly placed stars.
asterisk|14|ine:*h₂stḗr>grc:astḗr>grc:asterískos=little star|
astronaut|20|ine:*h₂stḗr>grc:astḗr>grc:ástron|Star plus nautes, sailor.
cycle|14|ine:*kʷékʷlos=wheel>grc:kýklos=wheel, circle>la:cyclus|
synonym|15|ine:*h₁nómn̥>grc:ónoma=name>grc:synṓnymon=having the same name|
anonymous|16|ine:*h₁nómn̥>grc:ónoma>grc:anṓnymos=without a name|
cardiac|15|ine:*ḱerd->grc:kardía=heart>grc:kardiakós|
octopus|18|ine:*pṓds>grc:poús=foot>grc:oktṓpous=eight-footed|Since it is Greek, the learned plural would be octopodes.
butter|0|ine:*gʷṓws>grc:boûs=cow>grc:boútyron=cow cheese>la:butyrum>ang:butere|
idea|14|ine:*weyd->grc:idéa=form, the look of a thing|
history|14|ine:*weyd->grc:historía=finding out by asking>la:historia|
story|13|ine:*weyd->grc:historía>la:historia>fro:estorie|History and story were one word until they split.
pyre|17|ine:*péh₂wr̥=fire>grc:pŷr=fire>grc:pyrá=hearth|
hydrogen|18|ine:*wódr̥=water>grc:hýdōr=water>fr:hydrogène=water-maker|Burn it and you get water.
galaxy|14|ine:*ǵlákts>grc:gála=milk>grc:galaxías=milky circle|Every galaxy is a milky way.
pentagon|16|ine:*pénkʷe=five>grc:pénte=five>grc:pentágōnon|
school|0|grc:skholḗ=leisure>la:schola>ang:scol|Greeks with free time spent it on learning. Or said they did.
planet|12|grc:planḗtēs=wanderer>la:planeta|Planets are the lights that do not keep their place among the stars.
sarcasm|16|grc:sárx=flesh>grc:sarkázein=to tear flesh|
sarcophagus|17|grc:sárx>grc:sarkophágos=flesh-eating|Coffins were made of a limestone thought to consume the body.
hippopotamus|16|grc:hippopótamos=river horse>la:hippopotamus|
philosophy|14|grc:philosophía=love of wisdom>la:philosophia|
music|13|grc:Moûsa=Muse>grc:mousikḗ=art of the Muses>la:musica|
museum|17|grc:Moûsa>grc:mouseîon=shrine of the Muses>la:museum|
panic|17|grc:Pā́n=the god Pan>grc:panikós=of Pan>fr:panique|Pan was blamed for sudden fear in lonely places.
echo|14|grc:ēkhṓ=sound|In myth, Echo was a nymph who faded until only her voice was left.
nausea|15|grc:naûs=ship>grc:nausía=seasickness>la:nausea|
nautical|16|grc:naûs>grc:nautikós=of sailors|
democracy|16|grc:dêmos=people>grc:dēmokratía=rule by the people>fr:démocratie|
dinosaur|19|grc:deinós=terrible|Richard Owen joined it to sauros, lizard, in the 1840s.
telephone|19|grc:phōnḗ=voice, sound|Tele means "far".
symphony|13|grc:phōnḗ>grc:symphōnía=sounding together>la:symphonia|
marathon|19|grc:márathon=fennel>grc:Marathṓn=a Greek town|The town was probably named for the fennel growing there. The race is named for the messenger legend.
atom|15|grc:átomos=uncuttable>la:atomus|A fine name until 1917 or so.
comet|0|grc:komḗtēs=long-haired>la:cometa|
crocodile|14|grc:krokódilos=lizard>la:crocodilus|
rhinoceros|14|grc:rhinókerōs=nose horn>la:rhinoceros|
gymnasium|16|grc:gymnós=naked>grc:gymnásion=training ground>la:gymnasium|Greek athletes trained with nothing on.
idiot|14|grc:idiṓtēs=private citizen>la:idiota|Someone who took no part in public life.
tragedy|14|grc:tragōidía=goat song>la:tragoedia|No one is certain where the goat came in.
treasure|12|grc:thēsaurós=storehouse>la:thesaurus>fro:tresor|
thesaurus|19|grc:thēsaurós>la:thesaurus|A treasury, but of words.
cemetery|14|grc:koimētḗrion=sleeping place>la:coemeterium|
church|0|grc:kȳriakón=of the Lord>ang:cirice|
bishop|0|grc:epískopos=overseer>la:episcopus>ang:biscop|
angel|0|grc:ángelos=messenger>la:angelus|
devil|0|grc:diábolos=slanderer>la:diabolus>ang:deofol|
clinic|17|grc:klī́nē=bed>grc:klīnikós=at the bedside|
helicopter|19|grc:hélix=spiral>fr:hélicoptère=spiral wing|It splits as helico + pter, not heli + copter.
utopia|16|grc:tópos=place|Thomas More combined "not" and "place". It means nowhere.
grammar|14|grc:grámma=letter>grc:grammatikḗ=art of letters>la:grammatica>fro:gramaire|
glamour|18|grc:grámma>grc:grammatikḗ>la:grammatica|A Scots twist on grammar. Book learning looked like magic, and magic looked good.
cybernetics|20|grc:kybernân=to steer>grc:kybernḗtēs=steersman|
govern|13|grc:kybernân>la:gubernare=to steer>fro:governer|Government and cybernetics share the same hand on the tiller.
sycophant|16|grc:sȳkophántēs=one who shows the fig>la:sycophanta|The fig may have been a rude gesture. Even the Greeks were unsure.
hysteria|19|grc:hystéra=womb>grc:hysterikós|Greek doctors blamed the womb for almost everything.
academy|15|grc:Akadḗmeia=the grove where Plato taught>la:academia|
acrobat|19|grc:akrobátēs=tiptoe walker>fr:acrobate|
acropolis|17|grc:pólis=city>grc:akrópolis=city on the height|
police|15|grc:pólis>grc:politeía=government>la:politia>fr:police|
politics|15|grc:pólis>grc:politikós=of citizens|
metropolis|14|grc:pólis>grc:mētrópolis=mother city>la:metropolis|
cosmopolitan|19|grc:pólis>grc:kosmopolítēs=citizen of the world|
cosmos|17|grc:kósmos=order, adornment|
cosmetic|17|grc:kósmos>grc:kosmētikós=skilled in adornment|To the Greeks the universe was, above all, well arranged.
agony|14|grc:agṓn=contest>grc:agōnía=struggle>la:agonia|
protagonist|17|grc:agṓn>grc:prōtagōnistḗs=first actor|
allergy|20|grc:állos=other>de:Allergie|
amethyst|13|ine:*médʰu=honey, mead>grc:méthy=wine>grc:améthystos=not drunk>la:amethystus>fro:ametiste|The stone was said to keep its wearer sober.
anatomy|14|grc:anatomḗ=cutting up>la:anatomia|
anemone|16|grc:ánemos=wind>grc:anemṓnē|
apology|16|grc:apología=speech in defence|
archipelago|16|grc:pélagos=sea>it:arcipelago=chief sea|It meant the Aegean, then its many islands.
arctic|14|ine:*h₂ŕ̥tḱos=bear>grc:árktos=bear>grc:arktikós=of the bear>la:arcticus|The bear is the constellation that circles the north.
athlete|15|grc:âthlon=prize>grc:athlētḗs=contestant>la:athleta|
atlas|16|grc:Átlas=Titan who held up the sky|His picture was on the front of early map books.
bible|14|grc:býblos=papyrus>grc:biblíon=little book>la:biblia>fro:bible|
cactus|18|grc:káktos=cardoon>la:cactus|
character|14|grc:kharaktḗr=stamped mark>la:character|
charisma|19|grc:kháris=grace>grc:khárisma=gift of grace|
chameleon|14|grc:khamailéōn=ground lion>la:chamaeleon|
chorus|16|grc:khorós=dance in a ring>la:chorus|
choir|13|grc:khorós>la:chorus>fro:quer|
chronic|15|grc:khrónos=time>grc:khronikós=of time|
clone|20|grc:klṓn=twig|Gardeners make a clone whenever they take a cutting.
critic|16|grc:krī́nein=to judge>grc:kritikós|
crisis|15|grc:krī́nein>grc:krísis=decision|The turning point of an illness.
hypocrite|13|grc:hypokritḗs=stage actor>la:hypocrita>fro:ypocrite|
cynic|16|ine:*ḱwṓ>grc:kýōn=dog>grc:kynikós=doglike>la:cynicus|
decade|15|ine:*déḱm̥>grc:déka=ten>grc:dekás=group of ten>la:decas>fro:decade|
diploma|17|grc:díplōma=folded paper>la:diploma|
diplomat|19|grc:díplōma>la:diploma>fr:diplomate|A diplomat carried folded letters from a king.
drama|16|grc:drâma=deed>la:drama|
eclipse|13|grc:ékleipsis=failure to appear>la:eclipsis>fro:eclipse|
economy|16|grc:oîkos=house>grc:oikonomía=household management>la:oeconomia|
ecology|19|grc:oîkos>de:Ökologie=study of the household|
parish|13|grc:oîkos>grc:paroikía=living beside>la:parochia>fro:paroisse|
ecstasy|14|grc:ékstasis=standing outside oneself>la:ecstasis>fro:extasie|
electric|17|grc:ḗlektron=amber>la:electricus=like amber|Rub amber and it pulls at feathers and hair.
enthusiasm|17|grc:enthousiasmós=possession by a god|
epidemic|17|grc:dêmos=people>grc:epidḗmios=among the people>fr:épidémique|
eureka|17|grc:heúrēka=I have found it|Archimedes is said to have shouted it from his bath.
fantasy|14|grc:phaínein=to show>grc:phantasía=appearance>la:phantasia>fro:fantasie|
phantom|13|grc:phaínein>grc:phántasma=apparition>la:phantasma>fro:fantosme|
phenomenon|16|grc:phaínein>grc:phainómenon=thing that appears>la:phaenomenon|
gorilla|19|grc:Górillai=a tribe of hairy people|From a sailor's report made about 2,500 years ago.
halcyon|14|grc:alkyṓn=kingfisher>la:alcyon|The bird was thought to calm the winter sea for its nest.
helium|19|ine:*sóh₂wl̥>grc:hḗlios=sun|It was seen in sunlight before it was found on Earth.
hygiene|17|grc:Hygíeia=goddess of health>fr:hygiène|
hypnosis|19|grc:hýpnos=sleep|
icon|16|grc:eikṓn=image>la:icon|
iris|14|grc:îris=rainbow>la:iris|
idol|13|ine:*weyd->grc:eîdos=form>grc:eídōlon=image>la:idolum>fro:idole|
kaleidoscope|19|grc:eîdos|Its inventor joined the Greek for beautiful, form and look.
labyrinth|14|grc:labýrinthos=maze>la:labyrinthus|
laconic|16|grc:Lákōn=a Spartan>grc:Lakōnikós>la:Laconicus|Spartans were famous for using few words.
lethargy|14|grc:lḗthē=forgetfulness>grc:lēthargía>la:lethargia|
machine|16|grc:mēkhanḗ=device>la:machina>fr:machine|
mechanic|14|grc:mēkhanḗ>grc:mēkhanikós>la:mechanicus|
martyr|0|grc:mártys=witness>la:martyr>ang:martyr|
mathematics|16|grc:máthēma=something learned>grc:mathēmatikós|
melancholy|14|grc:melankholía=black bile>la:melancholia>fro:melancolie|
mentor|18|grc:Méntōr=an adviser in the Odyssey|
metaphor|15|grc:metaphorá=carrying across>la:metaphora|
meteor|15|grc:metéōron=thing high in the air>la:meteorum|
mystery|14|grc:mystḗrion=secret rite>la:mysterium|
narcotic|14|grc:nárkē=numbness>grc:narkōtikós>fro:narcotique|
nectar|16|grc:néktar=drink of the gods>la:nectar|
nemesis|16|grc:Némesis=goddess of retribution|
nostalgia|18|grc:nóstos=homecoming|A doctor coined it for homesick Swiss soldiers.
ocean|13|grc:Ōkeanós=river around the world>la:oceanus>fro:occean|
odyssey|19|grc:Odysseús=hero of Homer's poem>grc:Odýsseia|
orchestra|17|grc:orkhḗstra=dancing floor>la:orchestra|
orchid|19|grc:órkhis=testicle>la:orchis|Dig one up and look at the roots.
oxygen|18|grc:oxýs=sharp, acid>fr:oxygène=acid-maker|
oxymoron|17|grc:oxýs>grc:oxýmōron=sharp and dull|The word is an example of itself.
parasite|16|grc:parásitos=guest at another's table>la:parasitus|
petroleum|16|grc:pétra=rock>ml:petroleum=rock oil|
parsley|0|grc:pétra>grc:petrosélinon=rock celery>la:petroselinum>ang:petersilie|
plastic|17|grc:plássein=to mould>grc:plastikós>la:plasticus|
plaster|0|grc:plássein>grc:émplastron=dressing daubed on>la:emplastrum>ang:plaster|
poet|14|grc:poiētḗs=maker>la:poeta>fro:poete|
psyche|17|grc:psȳkhḗ=breath, soul|
rhythm|16|grc:rhythmós=measured flow>la:rhythmus|
scandal|16|grc:skándalon=stumbling block>la:scandalum>fr:scandale|
skeleton|16|grc:skeletón=dried up|
siren|14|grc:Seirḗn=singer who lures sailors>la:Siren>fro:sereine|
squirrel|14|grc:skíouros=shadow tail>la:sciurus>fro:escureuil|An animal that sits in the shade of its own tail.
stoic|14|grc:stoá=porch>grc:stōikós>la:stoicus|The first Stoics taught on a painted porch in Athens.
strategy|19|grc:stratēgía=generalship>fr:stratégie|
symposium|16|grc:sympósion=drinking party>la:symposium|
theatre|14|grc:théātron=place for watching>la:theatrum>fro:theatre|
toxic|17|grc:tóxon=bow>grc:toxikón=arrow poison>la:toxicum|
trophy|16|grc:tropḗ=turning, rout>grc:trópaion=monument at the turning point>la:trophaeum>fr:trophée|Set up where the enemy turned and ran.
zodiac|14|grc:zôion=animal>grc:zōidiakós=circle of little animals>la:zodiacus>fro:zodiaque|
zoo|19|grc:zôion|Short for zoological gardens.
dolphin|14|grc:delphís>la:delphinus>fro:daulphin|
patriot|16|ine:*ph₂tḗr>grc:patḗr=father>grc:patriṓtēs=fellow countryman>la:patriota>fr:patriote|
lycanthrope|17|ine:*wĺ̥kʷos>grc:lýkos=wolf>grc:lykánthrōpos=wolf-man|

## english
mouse|0|ine:*muHs>gem:*mūs>ang:mus|
head|0|ine:*kaput>gem:*haubudą>ang:heafod|
guest|0|ine:*gʰostis>gem:*gastiz>ang:giest|
wheel|0|ine:*kʷékʷlos>gem:*hwehwlaz>ang:hweol|
star|0|ine:*h₂stḗr>gem:*sternǭ>ang:steorra|
mother|0|ine:*méh₂tēr>gem:*mōdēr>ang:modor|
tooth|0|ine:*h₃dónts>gem:*tanþs>ang:toþ|
name|0|ine:*h₁nómn̥>gem:*namô>ang:nama|
heart|0|ine:*ḱerd->gem:*hertô>ang:heorte|
foot|0|ine:*pṓds>gem:*fōts>ang:fot|
cow|0|ine:*gʷṓws>gem:*kōz>ang:cu|
wit|0|ine:*weyd->gem:*witją=knowledge>ang:witt|
fire|0|ine:*péh₂wr̥>gem:*fōr>ang:fyr|
water|0|ine:*wódr̥>gem:*watōr>ang:wæter|
otter|0|ine:*wódr̥>gem:*utraz=water animal>ang:otor|
milk|0|gem:*meluks>ang:meolc|
five|0|ine:*pénkʷe>gem:*fimf>ang:fif|
yoke|0|ine:*yewg->gem:*juką>ang:geoc|
moon|0|ine:*mḗh₁n̥s=moon, month>gem:*mēnô=moon>ang:mona|
month|0|ine:*mḗh₁n̥s>gem:*mēnōþs=month>ang:monaþ|
short|0|ine:*(s)ker-=to cut>gem:*skurtaz=cut off>ang:sceort|
shirt|0|ine:*(s)ker->gem:*skurtijǭ=short garment>ang:scyrte|
lord|0|gem:*hlaibaz=bread>ang:hlaf=loaf>ang:hlaford=loaf guardian|
lady|0|gem:*hlaibaz>ang:hlaf>ang:hlæfdige=loaf kneader|
daisy|0|ang:dæges eage=day's eye|The flower opens in the morning and closes at dusk.
world|0|gem:*weraz=man>ang:weorold=age of man|
werewolf|0|gem:*weraz>ang:werewulf=man-wolf|
gospel|0|ang:godspel=good news|
barn|0|ang:bereærn=barley house|
starboard|0|ang:steorbord=steering side|Boats were steered with an oar on the right.
sheriff|0|ang:scirgerefa=shire officer|
stirrup|0|ang:stigrap=climbing rope|
cobweb|14|ang:atorcoppe=poison head, a spider>enm:coppe=spider|
weird|0|ang:wyrd=fate|Shakespeare's weird sisters were fateful, not strange.
silly|0|ang:gesælig=blessed, happy|It slid from blessed to innocent to pitiable to foolish.
deer|0|gem:*deuzą=animal>ang:deor=any animal|
garlic|0|ang:garleac=spear leek|
walnut|0|gem:*walhaz=foreigner>ang:wealhhnutu=foreign nut|
Welsh|0|gem:*walhaz>ang:wælisc=foreign|The Welsh call themselves Cymry, roughly "fellow countrymen".
bonfire|15|enm:bonefire=fire of bones|
neighbour|0|ang:neahgebur=near dweller|
goodbye|16|enm:God be with ye=a blessing|
woman|0|ang:wif=woman>ang:wifmann=female person|
wife|0|ang:wif|
midwife|14|ang:wif>enm:midwif=with the woman|
Wednesday|0|ang:Wodnesdæg=Woden's day|
Friday|0|ang:Frigedæg=Frigg's day|
elbow|0|ang:elnboga=arm bend|
eleven|0|gem:*ainalif=one left>ang:endleofan|One left over after you have counted ten.
nostril|0|ang:nosþyrl=nose hole|
bridal|0|ang:brydealo=bride ale|A wedding party, named for the drinks.
gossip|0|ang:godsibb=godparent|Close friends who had things to tell each other.
yard|0|gem:*gardaz=enclosure>ang:geard=fenced ground|
daughter|0|ine:*dʰugh₂tḗr=daughter>gem:*duhtēr>ang:dohtor|
brother|0|ine:*bʰréh₂tēr>gem:*brōþēr>ang:broþor|
father|0|ine:*ph₂tḗr>gem:*fadēr>ang:fæder|
sister|0|ine:*swésōr=sister>gem:*swestēr>ang:sweostor|
night|0|ine:*nókʷts>gem:*nahts>ang:niht|
sun|0|ine:*sóh₂wl̥>gem:*sunnǭ>ang:sunne|
Sunday|0|ang:sunne>ang:sunnandæg=sun's day|
Monday|0|ang:mona>ang:monandæg=moon's day|
Tuesday|0|ang:Tiwesdæg=Tiw's day|Tiw was a god of war.
Thursday|0|ang:Þunresdæg=Thunor's day|The English name for Thor.
Saturday|0|ang:Sæternesdæg=Saturn's day|The one weekday that kept its Roman god.
three|0|ine:*tréyes=three>gem:*þrīz>ang:þrie|
two|0|ine:*dwóh₁=two>gem:*twai>ang:twa|
ten|0|ine:*déḱm̥>gem:*tehun>ang:tien|
seven|0|ine:*septḿ̥>gem:*sebun>ang:seofon|
eight|0|ine:*oḱtṓw>gem:*ahtōu>ang:eahta|
hundred|0|ine:*ḱm̥tóm>gem:*hundą>ang:hundred|
wolf|0|ine:*wĺ̥kʷos>gem:*wulfaz>ang:wulf|
hound|0|ine:*ḱwṓ>gem:*hundaz>ang:hund|
bear|0|gem:*berô=the brown one>ang:bera|Hunters may have avoided the animal's true name.
mead|0|ine:*médʰu>gem:*meduz>ang:medu|
knee|0|ine:*ǵónu=knee>gem:*knewą>ang:cneow|
red|0|ine:*h₁rewdʰ-=red>gem:*raudaz>ang:read|
rust|0|ine:*h₁rewdʰ->gem:*rustaz>ang:rust|
queen|0|ine:*gʷḗn=woman>gem:*kwēniz=woman, wife>ang:cwen|
loaf|0|ang:hlaf|
butterfly|0|ang:butere>ang:buterfleoge=butter fly|
breakfast|15|enm:brekefast=break the fast|
hussy|16|enm:huswif=housewife|
blood|0|gem:*blōþą>ang:blod|
bless|0|gem:*blōþą>ang:blod>ang:bletsian=to mark with blood|
fear|0|ang:fær=sudden danger|
girl|13|enm:gerle=child of either sex|
harvest|0|ine:*kerp->gem:*harbistaz=autumn>ang:hærfest=autumn|
whole|0|gem:*hailaz=whole, healthy>ang:hal|
holy|0|gem:*hailaz>gem:*hailagaz>ang:halig|
holiday|0|ang:halig>ang:haligdæg=holy day|
health|0|gem:*hailaz>gem:*hailiþō>ang:hælþ|
knight|0|gem:*knehtaz>ang:cniht=boy, servant|
meat|0|gem:*matiz=food>ang:mete=food|
mermaid|14|ang:mere=sea, lake>enm:mermayde|
naughty|14|ang:nawiht=nothing>enm:naughty=having nothing|
nightmare|13|gem:*marǭ>ang:mare=evil spirit>enm:nightmare|The mare was a goblin that sat on your chest, not a horse.
nickname|15|enm:ekename=additional name|An eke name was misheard as a neke name.
newt|15|ang:efeta>enm:ewte|An ewt became a newt.
adder|0|gem:*nadrǭ=snake>ang:nædre=snake|A nadder became an adder, the same slip in reverse.
orchard|0|ang:ortgeard|
sad|0|gem:*sadaz=full, sated>ang:sæd=full|
shepherd|0|ang:sceaphierde=sheep herder|
shrewd|14|enm:schrewed=wicked|
spider|0|gem:*spinnaną=to spin>ang:spiþra=spinner|
spinster|14|gem:*spinnaną>ang:spinnan>enm:spinnestere=woman who spins|
starve|0|gem:*sterbaną>ang:steorfan=to die|
steward|0|ang:stigweard=house guard|
tide|0|gem:*tīdiz=time>ang:tid=time|Yuletide still has the old meaning.
tidy|13|ang:tid>enm:tidy=timely|
town|0|gem:*tūną=fence>ang:tun=enclosure|
wedlock|0|ang:wedlac=giving of a pledge|
wind|0|ine:*h₂wéh₁n̥ts>gem:*windaz>ang:wind|
worm|0|gem:*wurmiz=serpent>ang:wyrm=serpent, dragon|
write|0|gem:*wrītaną=to scratch>ang:writan=to scratch, to write|
bridegroom|0|ang:brydguma=bride man|The guma, a man, was later mistaken for a groom.
acre|0|ine:*h₂éǵros>gem:*akraz>ang:æcer=field|
apple|0|gem:*aplaz>ang:æppel=any fruit|
Easter|0|ang:Eastre=a spring festival|
Lent|0|ang:lencten=spring|The days lengthen.
Christmas|0|grc:Khristós=anointed>la:Christus>ang:Crist>ang:Cristesmæsse=Christ's mass|
thing|0|gem:*þingą=assembly>ang:þing=meeting|Iceland's parliament is still called the Althing.
soon|0|ang:sona=at once|
stool|0|gem:*stōlaz=chair>ang:stol=seat|

## norse
fellow|0|ine:*peḱu->non:fé=cattle, money>non:félagi=one who puts down money|A business partner, long before he was jolly good.
egg|14|ine:*h₂ōwyóm>non:egg|It pushed out the native English word, which was ey.
skirt|13|ine:*(s)ker->gem:*skurtijǭ>non:skyrta=shirt|Shirt and skirt began as the same garment.
window|13|non:vindauga=wind eye|
husband|0|non:húsbóndi=householder|
sky|13|non:ský=cloud|
knife|0|non:knífr|
happy|14|non:happ=luck>enm:hap=chance|Perhaps, mishap and happen all come from the same word.
ugly|13|non:uggr=fear>non:uggligr=dreadful|
berserk|19|non:berserkr=bear shirt|Warriors said to fight in bearskin, or in the shape of bears.
ransack|13|non:rannsaka=to search a house|
law|0|non:lag=something laid down|
anger|13|non:angr=grief|
cake|13|non:kaka|
gift|13|non:gipt|
they|12|non:þeir|Even the pronouns were borrowed.
steak|15|non:steik=roasted on a stick|
reindeer|14|non:hreindýri|
awkward|14|non:ǫfugr=turned backwards|
geyser|18|is:geysir=gusher|Named after one hot spring in Iceland, Geysir.
saga|18|non:saga=something said|
troll|17|non:troll|
ski|18|non:skíð=split wood>no:ski|
fjord|17|non:fjǫrðr>no:fjord|
krill|20|no:krill=young fish|
tungsten|18|sv:tungsten=heavy stone|
ombudsman|20|non:umboðsmaðr=commissioned man>sv:ombudsman|
smorgasbord|19|sv:smörgåsbord=sandwich table|
birth|13|non:byrðr|
bag|13|non:baggi=bundle|
bask|14|non:baðask=to bathe oneself|
blunder|14|non:blunda=to shut the eyes|
call|0|non:kalla|
club|13|non:klubba|
crawl|14|non:krafla|
die|12|non:deyja|
dirt|13|non:drit=excrement|
dregs|14|non:dregg|
freckle|14|non:freknur|
get|13|non:geta|
gust|16|non:gustr|
hit|0|non:hitta=to meet with|
ill|13|non:illr=bad|
kid|13|non:kið=young goat|
kindle|13|non:kynda|
leg|13|non:leggr|
loan|13|non:lán|
loose|13|non:lauss|
mire|14|non:mýrr=bog|
mistake|14|non:mistaka=to take wrongly|
odd|14|non:oddi=third or extra number|
outlaw|0|non:útlagi=one outside the law|
raft|14|non:raptr=log|
raise|13|non:reisa|
root|0|non:rót|
rotten|13|non:rotinn|
scare|13|non:skirra=to frighten|
score|0|non:skor=notch, twenty|Shepherds cut one notch in a stick for every twenty sheep.
seem|13|non:sœma=to befit|
skill|12|non:skil=distinction|
skin|0|non:skinn=hide|
slaughter|14|non:slátr=butcher's meat|
sly|13|non:slœgr|
take|0|non:taka|
trust|13|non:traust=confidence|
Viking|19|non:víkingr=raider|
want|13|non:vanta=to lack|
weak|13|non:veikr|
wing|12|non:vængr|
wrong|0|non:rangr=crooked|
Valhalla|18|non:Valhǫll=hall of the slain|
valkyrie|18|non:valkyrja=chooser of the slain|
rune|17|non:rún=secret|
eider|18|non:æðr>is:æður|
moped|20|sv:moped=motor and pedals|
rutabaga|18|sv:rotabagge=root bag|
slalom|20|no:slalåm=sloping track|
wassail|13|non:ves heill=be healthy|A toast, before it was a song.

## french
dandelion|14|ine:*h₃dónts>la:dens>fro:dent de lion=lion's tooth|Look at the jagged leaves. This map is shaped like its seed head.
chief|13|ine:*kaput>la:caput>fro:chief=head|
chef|19|ine:*kaput>la:caput>fro:chief>fr:chef=head of the kitchen|Borrowed twice, 500 years apart.
achieve|14|ine:*kaput>la:caput>fro:achever=to bring to a head|
cabbage|15|fro:caboche=head|
pedigree|15|ine:*pṓds>la:pes>fro:pied de grue=crane's foot|The branching lines on a family tree looked like a bird's footprint.
garden|13|gem:*gardaz>fro:gardin|Yard stayed in England. Its cousin went to France and came back as garden.
mortgage|14|fro:mort gage=dead pledge|
curfew|14|fro:cuevrefeu=cover the fire|An evening bell told people to put out their hearths.
sabotage|20|fr:sabot=wooden shoe>fr:saboter=to bungle|The tale of clogs thrown into machines is probably a later invention.
bureau|17|fro:burel=coarse cloth>fr:bureau=desk|The cloth covered a desk, the desk filled an office, the office ran a government.
denim|17|fr:serge de Nîmes=cloth from Nîmes|
mayday|20|fr:m'aidez=help me|
etiquette|18|fro:estiquette=label>fr:étiquette|
ticket|16|fro:estiquette|
restaurant|19|fr:restaurant=restoring|First a restoring broth, then the place that sold it.
puny|16|fro:puisné=born later|
toilet|16|fr:toile=cloth>fr:toilette=little cloth|The cloth on a dressing table, then dressing, then the room, then the fixture.
biscuit|14|fro:bescuit=twice cooked|
souvenir|18|fr:souvenir=to remember|
parachute|18|fr:parachute=guard against a fall|
camouflage|20|fr:camoufler=to disguise|
jeopardy|14|fro:jeu parti=divided game|An evenly balanced game could go either way.
silhouette|18|fr:Silhouette=a finance minister|Étienne de Silhouette was known for penny-pinching. A cheap paper portrait took his name.
chandelier|17|la:candela>fro:chandelier=candle holder>fr:chandelier|
escape|13|la:cappa>fro:escaper=to slip out of one's cloak|Leave your pursuer holding only the cloak.
accompany|15|la:companio>fro:compaignon>fro:acompaignier|
croissant|19|la:crescere>fro:creissant>fr:croissant=crescent|
corridor|16|la:currere>it:corridore=running place>fr:corridor|
grenade|16|la:granum>la:granatum>fr:grenade=pomegranate|Round, and packed with seeds of powder.
foyer|19|la:focus>fr:foyer=hearth|Theatre-goers went there to get warm.
fuel|13|la:focus>fro:fouaille=firewood|
prestige|17|la:praestigium=illusion>fr:prestige=conjuring trick|
vignette|18|la:vinum>la:vinea>fro:vigne>fr:vignette=little vine|Early books had vine leaves drawn around the page.
mirror|13|la:mirari>fro:mireor|
mirage|19|la:mirari>fr:mirage|
friar|13|la:frater>fro:frere=brother|
apron|14|la:mappa>fro:naperon=little cloth|A napron was misheard as an apron.
napkin|15|la:mappa>fro:nape=tablecloth|
umpire|14|fro:nonper=not equal|A noumpere, the odd one out who settles a tie.
royal|14|la:rex>la:regalis>fro:roial|
parasol|17|la:sol>it:parasole=shield from the sun>fr:parasol|
rouge|15|ine:*h₁rewdʰ->la:ruber=red>la:rubeus>fr:rouge=red|
ruby|14|la:ruber>ml:rubinus>fro:rubi|
adieu|14|fro:a dieu=to God|
ambulance|19|fr:hôpital ambulant=walking hospital>fr:ambulance|
bayonet|17|fr:Bayonne=a town in south-west France>fr:baïonnette|
bouquet|18|fr:bouquet=little wood|
boutique|18|grc:apothḗkē=storehouse>la:apotheca>fr:boutique|
apothecary|14|grc:apothḗkē>la:apotheca>ml:apothecarius>fro:apotecaire|
budget|15|la:bulga=leather bag>fro:bougette=little bag|Ministers still open the Budget.
butcher|13|fro:bouchier=slaughterer of goats|
chauffeur|19|fr:chauffeur=stoker|Early steam cars had to be heated before they would go.
cliché|19|fr:cliché=printing plate|A plate prints the same thing again and again.
coward|13|la:cauda=tail>fro:coart|Either the tail turned in flight or the one between the legs.
queue|19|la:cauda>fr:queue=tail|
crayon|17|la:creta=chalk>fr:crayon|
danger|13|la:dominus=lord>fro:dangier=power of a lord|
dame|13|la:domina=lady>fro:dame|
dungeon|14|fro:donjon=castle keep|It was the tallest tower before it was the deepest cell.
noise|13|grc:nausía>la:nausea>fro:noise=quarrel|Perhaps from the racket of seasick passengers.
entrepreneur|19|fr:entreprendre=to undertake>fr:entrepreneur|
essay|16|fr:essai=attempt|
farce|16|la:farcire=to stuff>fr:farce=stuffing|Comic scenes were stuffed between the serious ones.
gargoyle|13|fro:gargouille=throat|It gargles rainwater off the roof.
grotesque|16|grc:krýptē=vault>it:grotta=cave>it:grottesco>fr:grotesque|Strange paintings were found in buried Roman rooms.
dessert|16|fr:desservir=to clear the table>fr:dessert|
hearse|14|la:hirpex=large rake>fro:herce=harrow|
journey|13|la:dies=day>la:diurnus=daily>fro:jornee=a day's travel|
journal|14|la:diurnus>fro:jornal=daily|
diary|16|la:dies>la:diarium=daily record|
lieutenant|14|fro:lieu tenant=place holder|
lingerie|19|la:linum=flax>fr:linge=linen>fr:lingerie|
menu|19|la:minutus=small>fr:menu=detailed list|
minute|14|la:minutus>la:minuta>fro:minute|
migraine|14|grc:hēmikrānía=half the skull>la:hemicrania>fro:migraine|
mustard|13|la:mustum=new wine>fro:moustarde|The seeds were ground up with grape juice.
nuance|18|la:nubes=cloud>fr:nuance=shade|
omelette|17|la:lamella=thin plate>fr:omelette|
parliament|13|fro:parler=to speak>fro:parlement=a talk|
parlour|13|fro:parler>fro:parleor=room for talking|
pawn|14|ine:*pṓds>la:pes>ml:pedo=foot soldier>fro:paon|
porcupine|15|fro:porc espin=spiny pig|
porpoise|14|fro:porpois=pork fish|
poison|13|la:potio=drink>fro:poison|
potion|14|la:potio>fro:pocion|Poison and potion were once the same drink.
rendezvous|16|fr:rendez-vous=present yourselves|
satchel|14|he:śaq>grc:sákkos>la:saccus>la:saccellus=little bag>fro:sachel|
sergeant|13|la:servire=to serve>fro:sergent=servant|
surgeon|14|grc:kheirourgós=hand worker>la:chirurgus>fro:cirurgien|
tennis|14|fro:tenez=take that!|Probably the server's shout.
travel|14|la:tripalium=torture frame of three stakes>fro:travailler=to toil|Medieval roads were hard work.
treacle|14|grc:thēriakḗ=cure for animal bites>la:theriaca>fro:triacle|
turquoise|14|fro:turqueise=Turkish stone|
venison|13|la:venari=to hunt>la:venatio>fro:veneison|

## romance
alarm|14|it:all'arme=to arms!>fro:alarme|
quarantine|17|it:quaranta=forty>it:quarantina=forty days|Ships waited offshore of Venice during outbreaks of plague.
bankrupt|16|it:banca=bench>it:banca rotta=broken bench|Moneylenders worked from a bench.
bank|15|it:banca|
volcano|17|la:Vulcanus=god of fire>it:vulcano|
influenza|18|it:influenza=influence|Epidemics were put down to the influence of the stars.
fiasco|19|it:fiasco=flask|Why a bottle came to mean a flop on stage is still a mystery.
vermicelli|17|it:vermicelli=little worms|
piano|18|it:piano e forte=soft and loud|Unlike a harpsichord, it could play both.
ballot|16|it:ballotta=little ball|Venetians voted by dropping balls into a box.
graffiti|19|it:graffio=scratch>it:graffiti=scratchings|
confetti|19|it:confetti=sweets|Italian carnival crowds threw sugared almonds, then paper.
zany|16|it:Zanni=a stock clown|A Venetian form of Gianni, or Johnny.
umbrella|17|la:umbra=shade>it:ombrello=little shade|Made for sun, not rain.
ghetto|17|it:ghetto=probably a foundry|The Jewish quarter of Venice was set up near an old foundry.
canyon|19|akk:qanû=reed>grc:kánna=reed>la:canna=reed, tube>es:cañón=tube|
cannon|15|akk:qanû>grc:kánna>la:canna>it:cannone=big tube|
mosquito|16|es:mosca=fly>es:mosquito=little fly|
siesta|17|la:sexta=sixth hour>es:siesta|Six hours after dawn is noon.
vanilla|17|la:vagina=sheath>es:vainilla=little pod|
armadillo|16|es:armadillo=little armoured one|
alligator|16|la:lacertus=lizard>es:el lagarto=the lizard|
cockroach|17|es:cucaracha|English speakers reshaped it into two words that they knew.
guerrilla|19|es:guerra=war>es:guerrilla=little war|
cargo|17|cel:*karros=wagon>la:carrus=wagon>es:cargar=to load|
marmalade|16|grc:melímēlon=honey apple>pt:marmelada=quince jam|
flamingo|16|pt:flamengo|
fetish|17|la:facticius=made by art>pt:feitiço=charm|
cobra|17|la:colubra=snake>pt:cobra de capello=hooded snake|
salami|19|ine:*sal->la:sal>it:salame=salted meat|
cappuccino|20|la:cappa>it:cappuccio=hood>it:cappuccino=Capuchin friar|The coffee matches the brown of a Capuchin friar's robe.
espresso|20|it:espresso=pressed out|
lasagna|19|grc:lásana=pot stand>la:lasanum=cooking pot>it:lasagna|
spaghetti|19|it:spago=string>it:spaghetti=little strings|
broccoli|17|it:brocco=shoot>it:broccoli=little shoots|
opera|17|la:opera=work>it:opera|
paparazzi|20|it:Paparazzo=a photographer in La Dolce Vita|
malaria|18|it:mala aria=bad air|Marsh air got the blame until the mosquito was caught.
novel|16|la:novus=new>it:novella=new little story|
stanza|16|it:stanza=room|
sonnet|16|la:sonus=sound>it:sonetto=little sound|
caprice|17|it:capriccio=shiver>fr:caprice|
casino|18|it:casa=house>it:casino=little house|
fresco|16|it:fresco=fresh|The paint goes on while the plaster is fresh.
vendetta|19|la:vindicta=revenge>it:vendetta|
bandit|16|it:bandito=banished|
ballerina|18|it:ballare=to dance>it:ballerina|
ballet|17|it:ballare>it:balletto=little dance>fr:ballet|
balcony|17|it:balcone|
carnival|16|it:carnevale=removal of meat|The last party before Lent.
cartoon|17|it:cartone=strong paper|First a full-size drawing for a painting.
inferno|19|it:inferno=hell|
tarantula|16|it:Taranto=a town in Italy>it:tarantola|
torso|18|it:torso=stalk, stump|
trampoline|18|it:trampoli=stilts>it:trampolino|
tornado|16|es:tronada=thunderstorm|
platinum|19|es:plata=silver>es:platina=little silver|
embargo|17|es:embargar=to bar>es:embargo|
flotilla|18|es:flota=fleet>es:flotilla=little fleet|
matador|17|es:matar=to kill>es:matador=killer|
mustang|19|es:mestengo=stray animal|
renegade|16|es:renegado=one who denied his faith|
rodeo|19|es:rodear=to go round>es:rodeo=round-up|
sherry|16|es:Jerez=a town in Spain|
stampede|19|es:estampida=crash, uproar|
stevedore|18|es:estibador=packer of ships|
vigilante|19|es:vigilante=watchman|
bonanza|19|es:bonanza=calm sea|
buckaroo|19|la:vacca>es:vaquero=cowboy|
comrade|16|es:camarada=roommate>fr:camarade|
lasso|18|la:laqueus=noose>es:lazo|
patio|19|es:patio=courtyard|
canary|16|la:canis>la:Canaria=island of dogs>es:canario|The bird is named after the islands, and the islands after dogs.
bodega|19|grc:apothḗkē>la:apotheca>es:bodega=wine cellar|
albino|18|la:albus>pt:albino|
caste|16|pt:casta=pure breed|
dodo|17|pt:doudo=fool|Perhaps because it had never learned to fear people.
molasses|16|pt:melaço|
coconut|17|pt:coco=grinning face|Look at the three dark spots on the shell.
palaver|18|grc:parabolḗ=comparison>la:parabola>pt:palavra=word|
parable|14|grc:parabolḗ>la:parabola>fro:parabole|
buffalo|16|grc:boúbalos=antelope>la:bubalus>pt:búfalo|

## arabic
coffee|16|ar:qahwa>tr:kahve>nl:koffie|From Yemen to Istanbul to Amsterdam to London, changing a little at each port.
alcohol|15|ar:al-kuḥl=powdered eye make-up>ml:alcohol=fine essence|It meant a fine powder, then a refined spirit.
algebra|16|ar:al-jabr=mending of broken parts>ml:algebra|In Spain an algebrista could also be a bonesetter.
algorithm|17|ar:al-Khwārizmī=a mathematician>ml:algorismus|He worked in Baghdad in the 9th century.
zero|16|ar:ṣifr=empty>ml:zephirum>it:zero|
cipher|14|ar:ṣifr>fro:cifre=zero|Zero and cipher are the same word, by two roads.
sofa|17|ar:ṣuffa=stone bench>tr:sofa|
cotton|14|ar:quṭn>fro:coton|
magazine|16|ar:makhāzin=storehouses>it:magazzino>fr:magasin|First a warehouse, then a store of ammunition, then a store of articles.
admiral|13|ar:amīr=commander>fro:amirail|
assassin|16|ar:ḥashīshī=hashish user>ml:assassinus|An insult used by enemies of a medieval sect. It is not evidence that they took the drug.
giraffe|16|ar:zarāfa>it:giraffa|
lemon|14|fa:līmū=citrus>ar:laymūn>fro:limon|
syrup|14|ar:shariba=to drink>ar:sharāb=a drink>ml:siropus|
sherbet|17|ar:shariba>ar:sharba=a drink>tr:şerbet|
sorbet|16|ar:shariba>ar:sharba>tr:şerbet>it:sorbetto|
mattress|13|ar:maṭraḥ=place where something is thrown>it:materasso>fro:materas|Cushions thrown on the floor.
tariff|16|ar:taʿrīf=notification>it:tariffa|
safari|19|ar:safar=journey>sw:safari|
monsoon|16|ar:mawsim=season>pt:monção|
ghoul|18|ar:ghūl=desert demon|
artichoke|16|ar:al-kharshūf>es:alcarchofa>it:articiocco|
apricot|16|la:praecox=early ripe>grc:praikókion>ar:al-barqūq>ca:abrecoc|Latin to Greek to Arabic to Catalan, and home again.
alcove|17|ar:al-qubba=the vault>es:alcoba|
elixir|14|grc:xḗrion=drying powder>ar:al-iksīr>ml:elixir|
alchemy|14|grc:khymeía=mixing metals>ar:al-kīmiyāʾ>ml:alchimia|
chemistry|17|grc:khymeía>ar:al-kīmiyāʾ>ml:alchimia|Drop the al- and it becomes a science.
jar|16|ar:jarra=clay pot>fr:jarre|
carat|15|grc:kerátion=carob seed>ar:qīrāṭ>it:carato|Carob seeds were used as tiny weights.
checkmate|14|peo:xšāyaθiya=king>fa:shāh=king>fa:shāh māt=the king is helpless>ar:shāh māta>fro:eschec mat|
chess|13|peo:xšāyaθiya>fa:shāh>fro:eschecs|
paradise|12|ave:pairidaēza=walled enclosure>grc:parádeisos=park>la:paradisus|A walled garden, before it was heaven.
bazaar|16|fa:bāzār=market|
caravan|16|fa:kārvān=group of travellers>fr:caravane|
van|19|fa:kārvān>fr:caravane|Just the end of caravan.
kiosk|17|fa:kūshk=pavilion>tr:köşk>it:chiosco>fr:kiosque|
shawl|17|fa:shāl>hi:śāl|
turban|16|fa:dulband>tr:tülbent=gauze, turban>fr:turbant|
tulip|16|fa:dulband>tr:tülbent>fr:tulipe|The flower looked like a turban.
yogurt|17|tr:yoğurt=thickened|
magic|14|peo:maguš=priest>grc:mágos=Persian priest>la:magica|
azure|14|fa:lājward=a place where lapis was mined>ar:lāzaward>fro:azur|
peach|14|grc:persikón=Persian fruit>la:persicum>fro:pesche|
tabby|17|ar:ʿattābī=striped silk>fr:tabis|A silk named for a district of Baghdad. Cats got the name later.
horde|16|tr:ordu=camp>pl:horda|
almanac|14|ar:al-manākh>ml:almanach|
sequin|17|ar:sikka=die for coins>it:zecca=mint>it:zecchino=gold coin>fr:sequin|
saffron|13|ar:zaʿfarān>ml:safranum>fro:safran|
sultan|16|ar:sulṭān=ruler>fr:sultan|
alkali|14|ar:al-qaly=ashes of saltwort>ml:alkali|
aubergine|18|fa:bādingān>ar:al-bāḏinjān>ca:albergínia>fr:aubergine|
amber|14|ar:ʿanbar=ambergris>ml:ambra>fro:ambre|
arsenal|16|ar:dār aṣ-ṣināʿa=house of making>it:arsenale=dockyard|
tamarind|16|ar:tamr hindī=Indian date>ml:tamarindus|
mohair|16|ar:mukhayyar=chosen>it:mocaiarro|
mummy|14|fa:mūm=wax>ar:mūmiyāʾ=embalmed body>ml:mumia>fro:mumie|
muslin|17|ar:al-Mawṣil=Mosul, in Iraq>it:mussolina>fr:mousseline|
nadir|14|ar:naẓīr as-samt=opposite the zenith>ml:nadir|
zenith|14|ar:samt ar-raʾs=path over the head>ml:cenit>fro:cenith|
sash|16|ar:shāsh=muslin cloth|
hazard|13|ar:az-zahr=the dice>es:azar>fro:hasard=game of dice|
henna|16|ar:ḥinnāʾ|
harem|17|ar:ḥarīm=forbidden place>tr:harem|
gazelle|16|ar:ghazāl>fr:gazelle|
lute|14|ar:al-ʿūd=the wood>fro:leut|
carafe|18|ar:gharrāfa>es:garrafa>it:caraffa>fr:carafe|
hummus|20|ar:ḥummuṣ=chickpeas|
kebab|17|ar:kabāb=roast meat|
jasmine|16|fa:yāsaman>ar:yāsamīn>fr:jasmin|
spinach|14|fa:ispanākh>ar:isbānakh>fro:espinache|
rook|14|fa:rukh>ar:rukhkh>fro:roc|The chess piece. The bird is a different word.
taffeta|14|fa:tāfta=woven>it:taffetà>fro:taffetas|
sheikh|16|ar:shaykh=old man|
fakir|17|ar:faqīr=poor man|
kismet|19|ar:qisma=share>tr:kısmet=fate|
minaret|17|ar:manāra=lighthouse>tr:minare>fr:minaret|
julep|14|fa:gulāb=rose water>ar:julāb>fro:julep|
macrame|19|ar:miqrama=embroidered cloth>tr:makrama>fr:macramé|
divan|16|fa:dīvān=council, register>tr:divan>fr:divan|From a book of accounts, to the officials, to their long seat.
pashmina|19|fa:pashm=wool>fa:pashmīna=woollen|
baklava|17|tr:baklava|
kaftan|16|fa:khaftān>tr:kaftan|

## india
yoga|19|ine:*yewg->sa:yoga=union, yoking|
chakra|19|ine:*kʷékʷlos>sa:cakra=wheel|
punch|17|ine:*pénkʷe>sa:pañca=five>hi:pā̃c=five|The drink, probably for its five ingredients. The other punch is unrelated.
pyjamas|19|ine:*pṓds>fa:pāy=foot, leg>hi:pāy-jāma=leg garment|
sugar|13|sa:śarkarā=grit, gravel>fa:shakar>ar:sukkar>fro:sucre|
candy|14|sa:khaṇḍa=broken piece>fa:qand>ar:qandī>fro:sucre candi|
orange|14|sa:nāraṅga=orange tree>fa:nārang>ar:nāranj>fro:orenge|The fruit came first. Before it arrived, English called the colour yellow-red.
ginger|0|sa:śṛṅgavera>grc:zingíberis>la:zingiber>ang:gingifer|The Sanskrit reshapes an older Dravidian word, related to Tamil iñci, ginger.
pepper|0|sa:pippalī=long pepper>grc:péperi>la:piper>ang:pipor|
crimson|15|sa:kṛmi=worm>ar:qirmiz=red dye insect>es:cremesín|
lilac|17|sa:nīla=dark blue>fa:nīlak=bluish>ar:līlak>fr:lilac|
aniline|19|sa:nīla>ar:an-nīl=indigo>pt:anil=indigo>de:Anilin|
opal|16|sa:upala=stone>grc:opállios>la:opalus|
shampoo|18|hi:cāmpo=press! massage!|It was a head massage before it was a soap.
bungalow|17|hi:banglā=in the Bengal style|
jungle|18|sa:jaṅgala=dry land>hi:jaṅgal=wild land|
loot|18|hi:lūṭ=plunder|
thug|19|hi:ṭhag=swindler|Where the Hindi word came from is uncertain.
juggernaut|17|sa:Jagannātha=lord of the world>hi:Jagannāth|A god whose huge chariot is pulled through the streets of Puri.
avatar|18|sa:avatāra=descent of a god|
karma|18|sa:karman=action|
nirvana|19|sa:nirvāṇa=blown out|As with a flame.
guru|17|sa:guru=heavy, weighty|
bandana|18|sa:bandhana=tying>hi:bāndhnū=tie-dye|
cot|17|hi:khāṭ=bedstead|
chutney|19|hi:caṭnī=something licked|
dinghy|19|hi:ḍīṅgī=small boat|
khaki|19|fa:khāk=dust>hi:khākī=dusty|
catamaran|17|ta:kaṭṭumaram=tied wood|
curry|16|ta:kaṟi=sauce for rice|
mango|16|ta:māṅkāy>ms:mangga>pt:manga|The stop in Malay is possible, not certain.
pariah|17|ta:paṟaiyar=drummers|
mongoose|17|mr:muṅgūs|No relation to goose. More than one are mongooses.
Zen|18|sa:dhyāna=meditation>zh:chán>ja:zen|India to China to Japan, along with the practice itself.
cummerbund|17|fa:kamarband=waist band>hi:kamarband|
dungarees|17|hi:ḍuṅgrī=coarse cloth|
cushy|20|fa:khush=pleasant>hi:khuś|
chit|18|hi:ciṭṭhī=note|
chintz|17|hi:chī̃ṭ=spatter|
cheetah|18|sa:citraka=speckled>hi:cītā|
toddy|17|hi:tāṛī=palm sap|
pundit|17|sa:paṇḍita=learned>hi:paṇḍit|
mantra|18|sa:mantra=instrument of thought|
mandala|19|sa:maṇḍala=circle|
rajah|16|ine:*h₃rḗǵs>sa:rājan=king>hi:rājā|
swastika|19|sa:svastika=sign of good fortune|A lucky charm for thousands of years before the Nazis took it.
sari|18|sa:śāṭī=strip of cloth>hi:sāṛī|
Buddha|17|sa:buddha=awakened|
rupee|17|sa:rūpya=stamped silver>hi:rupayā|
teak|17|ta:tēkku>pt:teca|
cheroot|17|ta:curuṭṭu=roll|
mulligatawny|18|ta:miḷaku-taṇṇīr=pepper water|
myna|18|sa:madana>hi:mainā|
pukka|18|sa:pakva=cooked, ripe>hi:pakkā=ripe, solid|
ghee|17|sa:ghṛta=clarified butter>hi:ghī|
jodhpurs|19|hi:Jodhpur=a city in Rajasthan|
sitar|19|fa:sitār=three strings>hi:sitār|
Blighty|20|ar:wilāya=province>hi:vilāyatī=foreign|Soldiers in India picked it up as a name for home.
seersucker|18|fa:shīr o shakar=milk and sugar>hi:sīrsakar|Smooth stripes and rough ones.
veranda|18|hi:varaṇḍā|
bangle|18|hi:baṅglī=glass bracelet|
dharma|18|sa:dharma=law, what is firm|
sutra|19|sa:sūtra=thread|
ashram|20|sa:āśrama=hermitage|
nabob|17|ar:nuwwāb=deputies>hi:navāb=governor|
cashmere|17|hi:Kaśmīr=Kashmir|

## asia
tea|17|zh:chá=tea>nan:tê>ms:teh>nl:thee|Countries supplied by sea from Fujian mostly say tea.
chai|20|zh:chá>fa:chāy>hi:cāy=tea|Countries supplied overland mostly say chai.
ketchup|17|nan:kê-tsiap=fish brine>ms:kecap=soy sauce|The route is probable, not proven. It had no tomatoes for its first hundred years or so in English.
tycoon|19|zh:dàjūn=great lord>ja:taikun|A title used for the shogun when writing to foreigners.
tsunami|19|ja:tsunami=harbour wave|
emoji|20|ja:emoji=picture character|Any likeness to emotion is a coincidence.
karaoke|20|ja:karaoke=empty orchestra|
origami|20|ja:origami=folded paper|
futon|19|ja:futon|
soy|17|zh:jiàngyóu=sauce oil>ja:shōyu>nl:soja|
honcho|20|zh:bānzhǎng=squad leader>ja:hanchō|
tofu|18|zh:dòufu=fermented beans>ja:tōfu|
rickshaw|19|ja:jinrikisha=person-powered vehicle|
sushi|19|ja:sushi=sour|It names the vinegared rice, not the fish.
haiku|19|ja:haiku=light verse|
ninja|20|ja:ninja=one who endures|
kung fu|20|zh:gōngfu=skill gained by effort|
gung-ho|20|zh:gōnghé=work together|Cut down from the name of the Chinese Industrial Cooperatives, then taken up by US Marines in the Second World War.
wok|20|yue:wohk=pan|
ginkgo|18|zh:yínxìng=silver apricot>ja:ginkyō|The odd -kg- spelling is thought to be an old copying slip.
lychee|16|yue:laihjī|
feng shui|18|zh:fēngshuǐ=wind and water|
kowtow|19|zh:kòutóu=to knock the head|
brainwash|20|zh:xǐnǎo=to wash the brain|Translated piece by piece.
dim sum|20|yue:dím sām=touch the heart|
ramen|20|zh:lāmiàn=pulled noodles>ja:rāmen|
bonsai|20|zh:pénzāi=tray planting>ja:bonsai|
samurai|18|ja:samurai=one who serves|
geisha|19|ja:geisha=art person|
kimono|19|ja:kimono=thing to wear|
judo|19|ja:jūdō=gentle way|
karate|20|ja:karate=empty hand|
sake|17|ja:sake|
sudoku|20|ja:sūdoku=single numbers|
manga|20|ja:manga=whimsical pictures|
anime|20|ja:anime=short for animation|English animation went to Japan and came home shorter.
umami|20|ja:umami=tastiness|
wasabi|20|ja:wasabi|
satsuma|19|ja:Satsuma=a province of Japan|
shogun|17|zh:jiāngjūn=general>ja:shōgun|
hibachi|19|ja:hibachi=fire bowl|
kamikaze|19|ja:kamikaze=divine wind|First the typhoon that wrecked a Mongol fleet.
sumo|19|ja:sumō=to wrestle|
sensei|19|zh:xiānshēng=born earlier>ja:sensei=teacher|
teriyaki|20|ja:teriyaki=glossy grilled|
shiitake|19|ja:shiitake=chinquapin mushroom|
edamame|20|ja:edamame=beans on the branch|
bok choy|20|yue:baahk choi=white vegetable|
chop suey|19|yue:jaahp seui=mixed bits|
sampan|17|yue:sāam báan=three planks|
shih tzu|20|zh:shīzi gǒu=lion dog|
ginseng|17|zh:rénshēn=man root|
kumquat|17|yue:gām gwāt=golden orange|
oolong|19|zh:wūlóng=black dragon|
wonton|20|yue:wàhn tān=swallowed cloud|
gyoza|20|zh:jiǎozi=dumpling>ja:gyōza|

## pacific
orangutan|17|ms:orang hutan=person of the forest|
amok|17|ms:amuk=frenzied attack|
gong|16|ms:gong|Named for the sound it makes.
bamboo|16|ms:bambu>pt:bambu>nl:bamboe|
compound|17|ms:kampung=enclosure, village|The walled kind, probably. The chemical kind is Latin.
cockatoo|17|ms:kakatua>nl:kaketoe|
sarong|19|ms:sarung=sheath|
gecko|18|ms:gekoq|An imitation of its call.
rattan|17|ms:rotan|
paddy|17|ms:padi=rice in the husk|
boondocks|20|tl:bundok=mountain|
taboo|18|to:tapu=sacred, forbidden|Noted down by James Cook in Tonga.
tattoo|18|ty:tatau=mark|The military drumbeat kind is Dutch.
ukulele|19|haw:ʻukulele=jumping flea|
wiki|20|haw:wikiwiki=quick|Named after the Wiki Wiki bus at Honolulu airport.
aloha|19|haw:aloha=love, greeting|
hula|19|haw:hula=dance|
kiwi|19|mi:kiwi|The bird first, then the people, then the fruit.
kangaroo|18|aus:gangurru=a large grey kangaroo|From Guugu Yimithirr. It never meant "I don't know".
boomerang|19|aus:bumarang|Probably from a language of the Sydney area, though the early records are unclear.
koala|18|aus:gula|
wombat|18|aus:wambad|
dingo|18|aus:dingu=tame dog|
budgerigar|19|aus:gidjirrigaa|Probably from Gamilaraay.
cassowary|17|ms:kasuari|
caddy|18|ms:kati=a weight of about 600 grams|First a box that held one kati of tea.
durian|16|ms:duri=thorn>ms:durian|
pangolin|18|ms:pengguling=one that rolls up|
rambutan|18|ms:rambut=hair>ms:rambutan|
mandarin|16|sa:mantrin=adviser>ms:menteri>pt:mandarim|
gingham|17|ms:genggang=ajar, with gaps>nl:gingang|
sago|16|ms:sagu|
satay|20|ms:sate|
cootie|20|ms:kutu=louse|
kookaburra|19|aus:guuguubarra=sound of its laugh|
wallaby|18|aus:wollabi|
billabong|19|aus:bilabang|
haka|19|mi:haka=dance|
mana|19|mi:mana=power, standing|
lei|19|haw:lei=garland|
kava|18|to:kava=bitter|

## americas
chocolate|17|nah:chocolātl=cacao drink>es:chocolate|
cocoa|18|nah:cacahuatl=cacao bean>es:cacao|
tomato|17|nah:tomatl=swelling fruit>es:tomate|
avocado|17|nah:āhuacatl>es:aguacate|
guacamole|20|nah:āhuacatl>nah:āhuacamōlli=avocado sauce>es:guacamole|
chilli|17|nah:chīlli>es:chile|
coyote|18|nah:coyōtl>es:coyote|
ocelot|18|nah:ōcēlōtl=jaguar>fr:ocelot|
hurricane|16|tnq:hurakán=storm>es:huracán|
barbecue|17|tnq:barbakoa=raised wooden frame>es:barbacoa|
hammock|16|tnq:hamaka>es:hamaca|
canoe|16|tnq:kanoa>es:canoa|
potato|16|tnq:batata=sweet potato>es:patata|
tobacco|16|tnq:tabako>es:tabaco|
maize|16|tnq:mahiz>es:maíz|
iguana|16|tnq:iwana>es:iguana|
savanna|16|tnq:zabana=treeless plain>es:sabana|
llama|17|qu:llama>es:llama|
condor|17|qu:kuntur>es:cóndor|
puma|18|qu:puma>es:puma|
quinoa|17|qu:kinwa>es:quinua|
jerky|19|qu:ch'arki=dried meat>es:charqui|
jaguar|17|tup:jaguara=beast of prey>pt:jaguar|
piranha|19|tup:piranha=tooth fish>pt:piranha|
toucan|16|tup:tukana>fr:toucan|
cashew|16|tup:akaîu>pt:caju|
petunia|19|tup:petyma=tobacco>fr:petun|Petunias are relatives of tobacco.
raccoon|17|alg:aroughcun=one that scratches with its hands|From Powhatan, written down in early Virginia.
moose|17|alg:moos=one that strips off bark|
skunk|17|alg:seganku=one that squirts|
opossum|17|alg:apasum=white animal|
squash|17|alg:askutasquash=eaten green|The vegetable, from Narragansett.
moccasin|17|alg:makasin=shoe|
pecan|18|alg:pakan=nut you crack with a stone>fr:pacane|
toboggan|19|alg:topaghan=sledge>fr:tabaganne|
chipmunk|19|alg:ajidamoo=one that comes down trees headfirst|
kayak|18|iu:qajaq|It reads the same in both directions.
igloo|19|iu:iglu=house|Any house, not only a snow one.
anorak|20|iu:annoraaq|
tamale|17|nah:tamalli>es:tamal|
axolotl|18|nah:āxōlōtl|
mesquite|18|nah:mizquitl>es:mezquite|
mescal|18|nah:mexcalli=baked agave>es:mezcal|
cannibal|16|tnq:kaniba=the Carib people>es:caníbal|
manatee|16|tnq:manatí=breast>es:manatí|
papaya|16|tnq:papaya>es:papaya|
guava|16|tnq:guayaba>es:guayaba|
guano|17|qu:wanu=dung>es:guano|
coca|16|qu:kuka>es:coca|
cocaine|19|qu:kuka>es:coca>de:Kokain|
pampas|18|qu:pampa=plain>es:pampa|
vicuña|17|qu:wik'uña>es:vicuña|
capybara|18|tup:kapi'iûara=grass eater|
tapioca|17|tup:tapi'oka=juice squeezed out>pt:tapioca|
tapir|18|tup:tapi'ira|
cougar|18|tup:sûasûarana=like a deer>pt:suçuarana>fr:couguar|
caribou|17|alg:qalipu=snow shoveller>fr:caribou|
terrapin|17|alg:torope=turtle|
totem|18|alg:odoodem=his clan|
powwow|17|alg:powwow=healer, one who dreams|
wigwam|17|alg:wigwam=dwelling|
tomahawk|17|alg:tamahaac=cutting tool|
hickory|17|alg:pawcohiccora=milky drink made from the nuts|
persimmon|17|alg:pasimenan=dried fruit|
hominy|17|alg:uskatahomen|
succotash|18|alg:msickquatash=boiled corn|
papoose|17|alg:papoos=child|

## africa
adobe|18|egy:ḏbt=brick>ar:aṭ-ṭūb=the brick>es:adobe|It has meant a mud brick for more than 4,000 years.
ebony|14|egy:hbny>grc:ébenos>la:ebenus|
ivory|13|egy:ꜣbw=elephant, ivory>la:ebur>fro:ivurie|
oasis|17|egy:wḥꜣt>grc:óasis>la:oasis|
pharaoh|0|egy:pr-ꜥꜣ=great house>he:parʿōh>grc:pharaṓ>la:pharao|The palace stood for the person in it, as when we say "the White House said".
gum|13|egy:qmyt>grc:kómmi>la:gummi>fro:gome|The sticky sort. The gums in your mouth are Old English.
paper|14|grc:pápyros=papyrus reed>la:papyrus>fro:papier|The Greek word may itself be Egyptian.
banana|16|afr:banaana>pt:banana|Probably from Wolof or a neighbouring language.
yam|16|afr:nyami=to eat>pt:inhame|From Wolof, Fula or a close relative.
okra|17|afr:ọ́kụ̀rụ̀|From Igbo.
zombie|18|kg:nzumbi=spirit, fetish|Kikongo and Kimbundu both have close matches. It came by way of Haiti.
chimpanzee|18|kg:ci-mpenzi=ape>fr:chimpanzé|
tsetse|19|kg:tsetse=fly|From Tswana.
impala|19|kg:impala|From Zulu.
gnu|18|khi:gnu>nl:gnoe|
aardvark|18|nl:aarde=earth>af:aardvark=earth pig|
trek|19|nl:trekken=to pull>af:trek=ox-wagon journey|
gumbo|19|kg:ki-ngombo=okra>fr:gombo|
voodoo|19|afr:vodũ=spirit>fr:voudou|
marimba|18|kg:marimba|
mamba|19|kg:imamba|
apartheid|20|af:apartheid=separateness|
meerkat|19|nl:meerkat=monkey>af:meerkat|
springbok|18|af:springbok=jumping buck|
veld|19|nl:veld=field>af:veld|
rooibos|20|af:rooibos=red bush|
commando|19|pt:comando=command>af:kommando=raiding party|
ubuntu|20|kg:ubuntu=humanity|
Jenga|20|sw:kujenga=to build|
macaque|17|kg:makaku=monkeys>pt:macaco>fr:macaque|
cola|18|afr:kola=the kola nut|
papyrus|14|grc:pápyros>la:papyrus|
ammonia|18|egy:jmn=the god Amun>grc:Ámmōn>la:sal ammoniacus=salt of Amun|The salt was collected near a temple of Amun in the Libyan desert.
ibis|14|egy:hbj>grc:îbis>la:ibis|
nitrogen|18|egy:nṯrj=natron>grc:nítron>fr:nitrogène|
okapi|20|afr:o-kapi|

## levant
cane|14|akk:qanû>grc:kánna>la:canna>fro:cane|
canal|15|akk:qanû>grc:kánna>la:canna>la:canalis=pipe, groove|
channel|13|akk:qanû>grc:kánna>la:canna>la:canalis>fro:chanel|
canon|0|akk:qanû>grc:kánna>grc:kanṓn=measuring rod, rule>la:canon|A straight reed made a ruler. A ruler made a rule.
alphabet|16|sem:ʾālep=ox>grc:álpha=the letter A>grc:alphábētos>la:alphabetum|Turn a capital A upside down to see the ox's head and horns.
cider|13|he:šēkār=strong drink>grc:síkera>la:sicera>fro:cidre|The Hebrew word is a relative of Akkadian šikaru, beer.
sack|0|he:śaq=sackcloth>grc:sákkos>la:saccus>ang:sacc|The Greeks took it from a Semitic language, most likely Phoenician. The Hebrew form is a close relative, and Akkadian had saqqu.
cumin|0|akk:kamūnu>grc:kýminon>la:cuminum>ang:cymen|
sabbath|0|he:šabbāt=rest>grc:sábbaton>la:sabbatum|
sabbatical|17|he:šabbāt>grc:sábbaton>grc:sabbatikós=of the sabbath|
amen|0|he:ʾāmēn=truly>grc:amḗn>la:amen|
jubilee|14|he:yōḇēl=ram's horn>grc:iōbēlaîos>la:jubilaeus>fro:jubile|A ram's horn trumpet announced the fiftieth year.
messiah|14|he:māšîaḥ=anointed>grc:messías|
hallelujah|16|he:hallelū-yāh=praise God|
camel|0|he:gāmāl=camel>grc:kámēlos>la:camelus|The Greek came from a Semitic language, though perhaps not Hebrew itself.
cinnamon|14|he:qinnāmôn>grc:kinnámōmon>la:cinnamomum>fro:cinamone|Greek writers credited the Phoenicians. The Hebrew word is a close relative.
sapphire|13|he:sappîr>grc:sáppheiros>la:sapphirus>fro:safir|
behemoth|14|he:bəhēmôt=beasts|
leviathan|14|he:liwyāṯān=sea monster>la:leviathan|
shibboleth|14|he:šibbōleṯ=ear of corn|In the Book of Judges, enemies were caught because they could not say it.
kosher|19|he:kāšēr=fit, proper>yi:kosher|
chutzpah|19|he:ḥuṣpā=insolence>yi:khutspe|
abbot|0|arc:ʾabbā=father>grc:abbâs>la:abbas>ang:abbod|
Satan|0|he:śāṭān=adversary>grc:Satanâs>la:Satan|
cherub|0|he:kərūḇ=winged being>grc:kheroúb>la:cherub|
rabbi|0|he:rabbî=my master>grc:rhabbí>la:rabbi|
manna|0|he:mān>grc:mánna>la:manna|
jot|16|sem:yōd=the letter yodh>grc:iôta=the letter I>la:iota|The smallest letter in the alphabet.
iota|17|sem:yōd>grc:iôta|
golem|19|he:gōlem=shapeless mass|
kibbutz|20|he:qibbūṣ=gathering|
maven|20|he:mēḇīn=one who understands>yi:meyvn|
sesame|15|akk:šamaššammu=oil plant>grc:sḗsamon>la:sesamum|
abacus|14|he:ʾāḇāq=dust>grc:ábax=counting board>la:abacus|Sums were first done in sand spread on a board.
mammon|14|arc:māmōnā=riches>grc:mamōnâs>la:mammona|
seraph|0|he:śərāp̄īm=burning ones>grc:serapheím>la:seraphim|
delta|14|sem:dālet=door>grc:délta=the letter D|River deltas are named for the triangular letter.
crocus|14|grc:krókos=saffron>la:crocus|
myrrh|0|akk:murru=bitter>grc:mýrrha>la:myrrha>ang:myrra|

## dutch
kindergarten|19|de:Kindergarten=children's garden|
hamster|17|goh:hamastro>de:Hamster|
noodle|18|de:Nudel|
poodle|18|de:Pudelhund=puddle dog|Poodles were bred to fetch from water.
dollar|16|de:Joachimsthaler=coin from Joachim's valley>nl:daler|
cobalt|17|de:Kobold=goblin>de:Kobalt|Miners blamed goblins for ore that made them ill.
nickel|18|de:Kupfernickel=copper demon>sv:nickel|It looked like copper ore, but no copper came out.
quartz|18|de:Quarz|
poltergeist|19|de:Poltergeist=noisy ghost|
rucksack|19|de:Rucksack=back sack|
wanderlust|20|de:Wanderlust=desire to hike|
glitch|20|yi:glitsh=a slip|
bagel|20|yi:beygl=ring|
klutz|20|yi:klots=wooden block|
cookie|18|nl:koek=cake>nl:koekje=little cake|
boss|17|nl:baas=master|
yacht|16|nl:jacht=hunt>nl:jachtschip=chasing ship|
landscape|16|nl:landschap=region|Dutch painters made it a kind of picture.
easel|16|nl:ezel=donkey|It carries the load.
coleslaw|18|nl:koolsla=cabbage salad|
frolic|16|nl:vrolijk=cheerful|
Santa Claus|18|nl:Sinterklaas=Saint Nicholas|
walrus|17|nl:walrus=whale horse|
gin|18|la:juniperus=juniper>nl:jenever=juniper>nl:genever|
brandy|17|nl:brandewijn=burnt wine|
iceberg|18|nl:ijsberg=ice mountain|
poppycock|19|nl:pappekak=soft dung|
skipper|14|nl:schip=ship>nl:schipper|
wildebeest|19|nl:wild beest=wild beast>af:wildebees|
spook|19|nl:spook=ghost|
stoop|18|nl:stoep=front step|
sleigh|17|nl:slee|
snoop|19|nl:snoepen=to eat sweets on the sly|
waffle|18|nl:wafel|
boulevard|18|nl:bolwerk=bulwark>fr:boulevard|Paris laid promenades on top of its old city walls.
cruise|17|nl:kruisen=to cross|
decoy|17|nl:kooi=cage|
deck|15|nl:dek=covering|
dope|19|nl:doop=dipping sauce|
etch|17|goh:azzon=to make eat>de:ätzen>nl:etsen|Acid eats into the metal.
filibuster|16|nl:vrijbuiter=pirate>es:filibustero|A senator holding the floor was said to be pirating the debate.
furlough|17|nl:verlof=leave|
maelstrom|17|nl:maalstroom=grinding stream|
manikin|16|nl:manneken=little man|
mannequin|18|nl:manneken>fr:mannequin|
quack|17|nl:kwakzalver=hawker of salves|
skate|17|nl:schaats|
slim|17|nl:slim=crooked, bad|
sloop|17|nl:sloep|
trigger|17|nl:trekken>nl:trekker=puller|
wagon|16|nl:wagen|
snorkel|20|de:Schnorchel=snout|
abseil|20|de:abseilen=to rope down|
blitz|20|de:Blitz=lightning|
delicatessen|19|de:Delikatessen=fine foods|
doppelgänger|19|de:Doppelgänger=double-goer|
dachshund|19|de:Dachshund=badger dog|
frankfurter|19|de:Frankfurt=a German city|
hamburger|19|de:Hamburg=a German city|There was never any ham in it.
kitsch|20|de:Kitsch=trash|
lager|19|de:Lager=storehouse|
muesli|20|de:Müesli=little mush|
pretzel|19|la:bracchium=arm>goh:brezitella>de:Brezel|Its shape is a pair of folded arms.
pumpernickel|18|de:Pumpernickel=farting goblin|Probably an insult before it was a bread.
schadenfreude|19|de:Schadenfreude=harm joy|
schnitzel|19|de:Schnitzel=little slice|
schnapps|19|de:Schnaps=gulp|
spiel|19|de:Spiel=game, play|
strudel|19|de:Strudel=whirlpool|Cut one open and look at the swirl.
waltz|18|de:walzen=to roll>de:Walzer|
yodel|19|de:jodeln=to call yo|
zeitgeist|19|de:Zeitgeist=spirit of the age|
zinc|17|de:Zinke=prong>de:Zink|
rottweiler|20|de:Rottweil=a German town>de:Rottweiler|
plunder|17|de:plündern=to rob of household goods|
hinterland|19|de:Hinterland=land behind|
schmooze|19|yi:shmuesn=to chat|
schlep|20|yi:shlepn=to drag|
schmaltz|20|yi:shmalts=melted fat|
nosh|20|yi:nashn=to nibble|
kvetch|20|yi:kvetshn=to squeeze|
lox|20|yi:laks=salmon|

## celtic
whiskey|18|ine:*wódr̥>ga:uisce=water>ga:uisce beatha=water of life|
clan|15|la:planta>ga:cland=offspring>gd:clann=children|A Latin plant took root in Gaelic, and grew a family.
car|14|cel:*karros>la:carrus>fro:carre=wheeled vehicle|
carry|14|cel:*karros>la:carrus>fro:carier=to move by cart|
career|16|cel:*karros>la:carrus>fr:carrière=racecourse|
chariot|14|cel:*karros>la:carrus>fro:chariot|
charge|13|cel:*karros>la:carrus>la:carricare=to load a wagon>fro:chargier|
slogan|16|gd:sluagh-ghairm=battle cry|
galore|17|ga:go leór=enough, plenty|
smithereens|19|ga:smidiríní=little bits|Probably Irish, although the Irish word is recorded later than the English one.
bog|14|ga:bog=soft|
trousers|17|ga:triubhas=close-fitting shorts|Its earlier history is uncertain, and may lead back to Old French.
loch|14|gd:loch=lake|
glen|15|gd:gleann=valley|
cairn|16|gd:càrn=heap of stones|
banshee|18|ga:bean sídhe=woman of the fairy mound|
bard|15|gd:bàrd=poet|
leprechaun|17|ga:leipreachán=small body|
penguin|16|cy:pen gwyn=white head|A likely guess, not a certainty. Penguins have black heads, but the name seems to have belonged first to the great auk.
corgi|20|cy:corgi=dwarf dog|
flannel|14|cy:gwlân=wool|
shamrock|16|ga:seamróg=little clover|
brogue|16|ga:bróg=shoe|
ptarmigan|16|gd:tàrmachan|The silent p was added to make it look Greek.
sporran|18|gd:sporan=purse|
ceilidh|19|gd:cèilidh=visit|
claymore|18|gd:claidheamh mòr=great sword|
capercaillie|16|gd:capall-coille=horse of the woods|
Tory|17|ga:tóraí=pursuer, outlaw|An insult that a political party decided to keep.
slob|18|ga:slaba=mud|
cwm|19|cy:cwm=valley|
eisteddfod|19|cy:eisteddfod=session|
coracle|16|cy:corwgl|
gull|15|cy:gŵylan|
colleen|19|ga:cailín=girl|
poteen|19|ga:poitín=little pot|
iron|0|cel:*īsarnom=iron>gem:*īsarną>ang:isern|The Celts taught their neighbours to work it.
ambassador|14|cel:*ambaxtos=servant>la:ambactus>it:ambasciatore>fro:ambassadeur|
druid|16|cel:*druwits=druid>la:druidae>fr:druide|
vassal|14|cel:*wastos=servant>ml:vassallus>fro:vassal|

## east
vodka|19|ine:*wódr̥>ru:voda=water>ru:vodka=little water|Whiskey, vodka and water are one word.
tsar|16|la:Caesar=family name of Julius Caesar>ru:tsar'|
kaiser|19|la:Caesar>de:Kaiser|
robot|20|cs:robota=forced labour|From Karel Čapek's play R.U.R. His brother Josef suggested the word.
pistol|16|cs:píšťala=pipe>de:Pistole>fr:pistole|The Czech pipe is the leading theory, not a settled one.
howitzer|17|cs:houfnice=catapult>de:Haubitze>nl:houwitser|
vampire|18|sh:vampir>de:Vampir>fr:vampire|
cravat|17|sh:Hrvat=a Croat>fr:cravate|Croatian soldiers wore scarves, and Paris copied them.
coach|16|hu:kocsi=from the village of Kocs>de:Kutsche>fr:coche|A tutor "carries" a student through an exam, hence the sports kind.
hussar|16|hu:huszár=light horseman|
goulash|19|hu:gulyás=herdsman|
paprika|19|sh:papar=pepper>hu:paprika|
mammoth|17|ru:mamont|
sputnik|20|ru:sputnik=travelling companion|
steppe|17|ru:step'|
sable|13|ru:sobol'>fro:sable|
babushka|19|ru:babushka=grandmother|
polka|19|cs:polka|
slave|13|ml:Sclavus=a Slav>fro:esclave|So many Slavic people were enslaved in the early Middle Ages that their name became the word.
sauna|19|fi:sauna|
parka|18|nen:parka=skin coat>ru:parka|
balalaika|18|ru:balalajka|
cosmonaut|20|grc:kósmos>ru:kosmonavt=universe sailor|
glasnost|20|ru:glasnost'=openness|
gulag|20|ru:GULAG=initials of the camp administration|
perestroika|20|ru:perestrojka=rebuilding|
pogrom|19|ru:pogrom=devastation|
samovar|19|ru:samovar=self-boiler|
troika|19|ine:*tréyes>ru:trojka=set of three|
tundra|19|ru:tundra|
taiga|19|ru:tajga|
beluga|16|ru:belyj=white>ru:beluga|
blintz|20|ru:blinec=little pancake>yi:blintse|
pierogi|19|pl:pierogi=stuffed pastries|
sabre|17|hu:szablya>de:Säbel>fr:sabre|
Bolshevik|20|ru:bol'ševik=one of the majority|
apparatchik|20|ru:apparatčik=man of the machine|
cossack|16|tr:kazak=wanderer>ru:kazak|
pilsner|19|cs:Plzeň=a Czech city>de:Pilsner|
borscht|19|ru:boršč=hogweed soup>yi:borsht|
shaman|17|ru:šaman>de:Schamane|

## coined
sandwich|18|en:Earl of Sandwich=John Montagu, 1718 to 1792|He is said to have wanted a meal that he could eat with one hand.
serendipity|18|en:Serendip=old name for Sri Lanka|Horace Walpole coined it in 1754, after a tale of three lucky princes.
boycott|19|en:Captain Boycott=a land agent in Ireland|His neighbours refused to deal with him in 1880.
cardigan|19|en:Earl of Cardigan=James Brudenell|
quark|20|en:Three quarks for Muster Mark=a line in Finnegans Wake|Murray Gell-Mann had the sound first, then found the spelling in Joyce.
chortle|19|en:chuckle + snort=Lewis Carroll's blend|
gas|17|grc:kháos=void>nl:gas|The chemist Jan Baptist van Helmont wrote down chaos as a Dutch speaker heard it.
jeans|19|en:Gene fustian=cloth from Genoa|
bikini|20|en:Bikini Atoll=nuclear test site|The swimsuit appeared days after the first test there in 1946.
nicotine|19|fr:Jean Nicot=ambassador who sent tobacco to Paris>fr:nicotine|
dunce|16|en:Duns Scotus=a brilliant philosopher|His rivals mocked his followers, and the insult stuck to the wrong man.
maverick|19|en:Samuel Maverick=a Texan who left his cattle unbranded|
mesmerise|19|de:Franz Mesmer=a physician|
saxophone|19|fr:Adolphe Sax=an instrument maker|
scuba|20|en:S.C.U.B.A.=self-contained underwater breathing apparatus|
laser|20|en:L.A.S.E.R.=light amplification by stimulated emission of radiation|
radar|20|en:R.A.D.A.R.=radio detection and ranging|
meme|20|grc:mímēma=something imitated|Richard Dawkins trimmed it to rhyme with gene, in 1976.
tuxedo|19|alg:Tuxedo=a place name in New York|
pixel|20|en:pix + element=picture element|
smog|20|en:smoke + fog=a blend|
brunch|19|en:breakfast + lunch=a blend|
blurb|20|en:Miss Belinda Blurb=an invented woman|Gelett Burgess put her on a joke book jacket in 1907.
nerd|20|en:nerd=a creature in Dr. Seuss, 1950|The creature is the first in print. Whether it is the source is unproven.
volt|19|it:Alessandro Volta=inventor of the battery|
watt|19|en:James Watt=a steam engineer|
ampere|19|fr:André-Marie Ampère=a physicist|
hertz|20|de:Heinrich Hertz=first to detect radio waves|
galvanise|19|it:Luigi Galvani=he made frogs' legs twitch>fr:galvaniser|
pasteurise|19|fr:Louis Pasteur=a chemist|
guillotine|18|fr:Joseph-Ignace Guillotin=a doctor>fr:guillotine|He proposed it as a kinder way to die. He did not invent it.
leotard|19|fr:Jules Léotard=a trapeze artist|
sideburns|19|en:Ambrose Burnside=a general with bold whiskers|
shrapnel|19|en:Henry Shrapnel=a British officer|
wellington|19|en:Duke of Wellington=Arthur Wellesley|
bloomers|19|en:Amelia Bloomer=a campaigner for women's rights|
diesel|19|de:Rudolf Diesel=an engineer|
praline|18|fr:Marshal du Plessis-Praslin=his cook made it>fr:praline|
dahlia|19|sv:Anders Dahl=a botanist|
magnolia|18|fr:Pierre Magnol=a botanist|
begonia|18|fr:Michel Bégon=a governor who loved plants|
fuchsia|18|de:Leonhart Fuchs=a botanist|
biro|20|hu:László Bíró=inventor of the ballpoint pen|
stetson|19|en:John B. Stetson=a hat maker|
teddy bear|20|en:Theodore Roosevelt=he refused to shoot a captured bear|
jacuzzi|20|en:Jacuzzi=a family of Italian-American engineers|
zeppelin|20|de:Ferdinand von Zeppelin=an airship builder|
gerrymander|19|en:Gerry + salamander=a voting district drawn in the shape of one|
pandemonium|17|en:Pandæmonium=the capital of Hell in Paradise Lost|
yahoo|18|en:Yahoo=a brute in Gulliver's Travels|
googol|20|en:googol=made up by a nine-year-old boy|
motel|20|en:motor + hotel=a blend|
podcast|21|en:iPod + broadcast=a blend|
blog|20|en:web + log=a blend|
cyborg|20|en:cybernetic + organism=a blend|
spam|20|en:Spam=tinned meat, then a Monty Python sketch|
sonar|20|en:S.O.N.A.R.=sound navigation and ranging|
snafu|20|en:S.N.A.F.U.=situation normal, all fouled up|
chauvinism|19|fr:Nicolas Chauvin=a soldier who adored Napoleon>fr:chauvinisme|He may never have existed.
quisling|20|no:Vidkun Quisling=a Norwegian who ruled for the Nazis|
pavlova|20|ru:Anna Pavlova=a ballerina|
balaclava|19|ru:Balaklava=a town in Crimea|
bedlam|15|en:Bethlem=a London hospital for the insane|
spa|17|fr:Spa=a Belgian town with mineral springs|
magenta|19|it:Magenta=a battle fought in 1859|
limousine|20|fr:Limousin=a region of France>fr:limousine|
tangerine|18|en:Tangier=a port in Morocco|
badminton|19|en:Badminton House=an English country house|
currant|14|fro:raisins de Corinthe=grapes of Corinth|
champagne|17|fr:Champagne=a region of France|
duffel|17|nl:Duffel=a Belgian town|
`;
