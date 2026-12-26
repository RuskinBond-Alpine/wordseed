/*
  WORD DATA. Add a word by adding a line under a heading:

    word | century | meaning | path | story (optional)

  century : when the word reached English. 0 means Old English (before about 1100).
  meaning : what the word means today, in one short line. It appears under the heading.
  path    : oldest step first, steps separated by ">", each  lang:form=meaning
  "## key" starts a group. Words whose paths share a step become cousins.
  The meaning of an older form only has to be written once.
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
salary|14|Regular pay for a job, usually counted by the year.|ine:*sal-=salt>la:salarium=stipend, linked to salt>fro:salarie|You may hear that Roman soldiers were paid in salt. The link to salt is real, but no ancient source proves the story.
salad|14|A cold dish of mixed vegetables, often with a dressing.|ine:*sal->la:sal=salt>fro:salade=something salted|
sauce|14|A liquid served with food to add flavour.|ine:*sal->la:sal>la:salsa=salted things>fro:sauce|Spanish salsa is the same word.
sausage|15|Minced, seasoned meat packed into a thin skin.|ine:*sal->la:sal>la:salsicia=seasoned with salt>fro:saussiche|
muscle|14|Body tissue that tightens to make you move.|ine:*muHs=mouse>la:musculus=little mouse>fr:muscle|A flexing biceps looked, to someone, like a mouse running under the skin.
candidate|17|Someone trying to be chosen for a job or office.|ine:*kand-=to shine>la:candidus=bright white>la:candidatus=dressed in white|Romans running for office whitened their togas with chalk.
candid|17|Honest and direct, even about awkward things.|ine:*kand->la:candidus|It meant white, then pure, then frank.
candle|0|A stick of wax with a wick that burns to give light.|ine:*kand->la:candela=a light>ang:candel|
companion|13|Someone who spends time or travels with you.|la:companio=someone you share bread with>fro:compaignon|Com is "with" and panis is "bread".
company|13|A business, or the pleasure of having people with you.|la:companio>fro:compagnie|
rival|16|Someone competing with you for the same thing.|la:rivus=stream>la:rivalis=one who shares a stream|Neighbours who drew water from the same stream had plenty to argue about.
calculate|16|To work out an answer using numbers.|la:calculus=pebble>la:calculare=to count with pebbles|
digit|14|A single numeral from 0 to 9, or a finger or toe.|la:digitus=finger or toe|
nice|13|Pleasant, kind or enjoyable.|la:nescius=ignorant>fro:nice=foolish|It moved from foolish to fussy to precise, and only then to pleasant.
villain|14|The wicked character in a story, or a wicked person.|la:villa=country house>ml:villanus=farmhand>fro:vilain=peasant|Pure snobbery. A farm worker slowly turned into a scoundrel.
village|14|A small group of houses in the country, smaller than a town.|la:villa>fro:village|
trivial|15|Of very little importance.|la:trivium=where three roads meet>la:trivialis=commonplace|
cancel|14|To call off something that was planned.|la:cancelli=lattice bars>la:cancellare=to cross out>fro:canceler|Crossing out lines of text leaves a lattice pattern.
chancellor|11|A senior official, such as the head of a government or university.|la:cancelli>la:cancellarius=usher at the barrier>fro:chancelier|
sinister|15|Giving a feeling that something evil is near.|la:sinister=on the left|
vaccine|18|A substance that trains the body to resist a disease.|la:vacca=cow>la:vaccinus=from a cow|Edward Jenner used cowpox to protect people from smallpox.
auspicious|16|Suggesting that things will go well.|la:auspex=watcher of birds>la:auspicium=omen|Roman priests read the future in the way birds flew.
pupil|14|The dark opening in the centre of the eye, or a schoolchild.|la:pupa=doll or girl>la:pupilla=little doll>fro:pupille|Look into someone's eye and you see a tiny reflection of yourself.
library|14|A place where books are kept to read or borrow.|la:liber=bark, then book>la:librarium=bookcase>fro:librairie|
ambition|14|A strong wish to succeed or achieve something.|la:ambire=to go around>la:ambitio=canvassing for votes>fro:ambition|
arena|17|A large space with seats around it for sports or shows.|la:harena=sand|Sand covered the floor to soak up the blood.
explode|16|To burst apart with sudden force.|la:explodere=to clap off the stage|Roman crowds clapped bad actors out of the theatre.
decimate|16|To destroy a large part of something.|la:decimare=to take one in ten|
insult|16|To say or do something rude that offends someone.|la:insultare=to leap upon|
manure|14|Animal dung spread on soil to help plants grow.|la:manu operari=to work by hand>fro:manouvrer|It meant working the land before it meant what you put on it.
manoeuvre|18|A skilful or carefully planned movement.|la:manu operari>fr:manœuvre|
money|13|Coins, notes or credit used to pay for things.|la:Moneta=a title of the goddess Juno>fro:moneie|Rome's mint stood beside the temple of Juno Moneta.
mint|0|A place where coins are made.|la:Moneta>ang:mynet=coin|The place that makes coins. The herb is a different word.
street|0|A public road in a town, usually lined with buildings.|la:strata=paved road>ang:stræt|
wine|0|An alcoholic drink made from fermented grapes.|la:vinum=wine>ang:win|
vinegar|14|A sour liquid used in cooking and pickling.|la:vinum>fro:vinaigre=sour wine|
cheese|0|A food made from the pressed curds of milk.|la:caseus=cheese>ang:cese|
peculiar|15|Strange or unusual, or belonging to one person or place.|ine:*peḱu-=livestock>la:peculium=private property>la:peculiaris=one's own|Cattle were wealth. What was yours alone became what was odd about you.
pecuniary|16|To do with money.|ine:*peḱu->la:pecunia=money|
hospital|13|A place where sick or injured people are treated.|ine:*gʰostis=stranger or guest>la:hospes=host or guest>ml:hospitale=guest house>fro:hospital|
hotel|17|A building where travellers pay to stay.|ine:*gʰostis>la:hospes>ml:hospitale>fr:hôtel|
hostile|16|Unfriendly and ready to oppose or fight.|ine:*gʰostis>la:hostis=enemy>la:hostilis|The same ancient word for a stranger gave us both hospitality and hostility.
capital|13|The city where a country has its government, or wealth used to make more.|ine:*kaput=head>la:caput=head>la:capitalis=of the head|
captain|14|The person in charge of a ship, aircraft or team.|ine:*kaput>la:caput>la:capitaneus=chief>fro:capitaine|
chapter|13|One of the main sections of a book.|ine:*kaput>la:caput>la:capitulum=little head>fro:chapitre|
cattle|13|Cows, bulls and oxen kept on a farm.|ine:*kaput>la:caput>ml:capitale=property>fro:catel=property|Once it meant everything you owned. Your animals were most of it.
maternal|15|To do with being a mother.|ine:*méh₂tēr=mother>la:mater=mother>la:maternus|
noun|14|A word that names a person, place, thing or idea.|ine:*h₁nómn̥=name>la:nomen=name>fro:nom|
courage|14|The strength to face danger, pain or fear.|ine:*ḱerd-=heart>la:cor=heart>fro:corage|
pedal|17|A lever pushed with the foot.|ine:*pṓds=foot>la:pes=foot>la:pedalis=of the foot|
beef|13|Meat from a cow, bull or ox.|ine:*gʷṓws=cow>la:bos=ox>fro:buef|English farmers kept the cow. Norman diners ate the beef.
video|20|Recorded moving pictures.|ine:*weyd-=to see, to know>la:videre=to see|Video is Latin for "I see".
lettuce|13|A leafy green plant eaten in salads.|ine:*ǵlákts=milk>la:lac=milk>la:lactuca=milky plant>fro:laitue|Snap a lettuce stem and it leaks white sap. Linguists still argue over how the Latin and Greek words for milk are related.
oval|16|Shaped like an egg or a stretched circle.|ine:*h₂ōwyóm=egg>la:ovum=egg>ml:ovalis|
join|13|To connect things, or to become a member.|ine:*yewg-=to yoke together>la:iungere=to join>fro:joindre|
plant|0|A living thing that grows in the ground, such as a flower or tree.|la:planta=shoot, cutting>ang:plante|
dentist|18|Someone trained to look after teeth.|ine:*h₃dónts=tooth>la:dens=tooth>fr:dentiste|
mussel|0|A shellfish with a dark, hinged shell.|la:musculus>ang:muscle|The same Latin little mouse as muscle.
incandescent|18|Glowing with heat, or extremely angry.|ine:*kand->la:candere=to shine>la:incandescere=to glow|
derive|14|To get something from a source.|la:rivus>la:derivare=to draw off a stream>fro:deriver|
arrive|13|To reach a place.|la:ripa=river bank>la:arripare=to come to shore>fro:ariver|You could once only arrive by water.
calculus|17|The branch of mathematics that studies change.|la:calx=limestone>la:calculus|
calcium|19|A soft metal element found in bones, teeth and limestone.|la:calx|
chalk|0|Soft white rock, or a stick of it used for writing.|la:calx>ang:cealc|
digital|15|Storing or showing information as numbers, as computers do.|la:digitus>la:digitalis=of a finger|People counted on their fingers long before computers did.
cap|0|A soft, close-fitting hat, often with a peak.|la:cappa=cloak>ang:cæppe|
chapel|13|A small church, or a room set aside for prayer.|la:cappa>ml:cappella=little cloak>fro:chapele|The first chapel was the shrine that kept the cloak of Saint Martin.
focus|17|The point where rays meet, or the centre of attention.|la:focus=hearth|The astronomer Kepler borrowed the word for the burning point of a lens.
January|14|The first month of the year.|la:Ianus=god of doorways>la:Ianuarius=month of Janus|
September|0|The ninth month of the year.|ine:*septḿ̥=seven>la:septem=seven>la:September=seventh month|The Roman year once began in March.
October|0|The tenth month of the year.|ine:*oḱtṓw=eight>la:octo=eight>la:October=eighth month|
December|0|The twelfth and last month of the year.|ine:*déḱm̥=ten>la:decem=ten>la:December=tenth month|
dean|14|A senior official in a university or cathedral.|la:decem>la:decanus=chief of ten>fro:deien|
dime|14|A US or Canadian coin worth ten cents.|la:decem>la:decimus=tenth>fro:disme=tenth part|
janitor|16|Someone who cleans and looks after a building.|la:ianua=door>la:ianitor=doorkeeper|
senate|13|A law-making council, often the upper house of a parliament.|la:senex=old man>la:senatus=council of elders>fro:senat|
senior|14|Older, or higher in rank.|la:senex>la:senior=older|
sir|13|A polite way to address a man, and the title of a knight.|la:senex>la:senior>fro:sire=lord|
genius|14|Someone with exceptional intelligence or talent.|la:genius=guardian spirit|You used to have a genius, not be one.
gladiator|15|A fighter who entertained crowds in ancient Rome.|la:gladius=sword>la:gladiator=swordsman|
gladiolus|16|A garden plant with tall spikes of bright flowers.|la:gladius>la:gladiolus=little sword|Named for its blade-shaped leaves.
lunatic|13|An old word for a mad person, now a wildly foolish one.|la:luna=moon>la:lunaticus=moonstruck|
mile|0|A distance of 1,760 yards, or about 1.6 kilometres.|la:mille=thousand>la:milia=thousands>ang:mil|A Roman mile was a thousand double paces.
million|14|A thousand thousands, or 1,000,000.|la:mille>it:milione=big thousand>fro:milion|
millennium|17|A period of a thousand years.|la:mille>la:millennium=thousand years|
mob|17|A large, disorderly crowd.|la:mobile vulgus=fickle crowd|
moment|14|A very short period of time.|la:momentum=movement>fro:moment|
monster|13|A large, frightening imaginary creature.|la:monere=to warn>la:monstrum=omen>fro:monstre|A strange birth was taken as a warning from the gods.
monument|13|Something built to remember a person or event.|la:monere>la:monumentum=reminder|
navy|14|A country's warships and the people who serve on them.|la:navis=ship>fro:navie=fleet|
navigate|16|To find the way and steer a course.|la:navis>la:navigare=to sail|
nebula|17|A vast cloud of gas and dust in space.|la:nebula=mist|
onion|14|A round vegetable with layers and a strong taste and smell.|la:unio=large pearl, onion>fro:oignon|
pavilion|13|A light building or large tent used for shows or sport.|la:papilio=butterfly>fro:paveillon=tent|A big tent spreads like a pair of wings.
pastor|14|A minister in charge of a Christian church.|la:pastor=shepherd>fro:pastor|
pencil|14|A thin stick with a graphite core for writing or drawing.|la:penicillum=little tail, a brush>fro:pincel|A pencil was first a fine paintbrush.
penicillin|20|An antibiotic medicine first found in a mould.|la:penicillum>la:Penicillium=brush-shaped mould|
pen|14|A tool for writing with ink.|la:penna=feather>fro:penne|
plumber|14|Someone who fits and repairs water pipes.|la:plumbum=lead>la:plumbarius=lead worker>fro:plommier|Roman water pipes were made of lead.
plunge|14|To fall or dive suddenly downwards.|la:plumbum>fro:plongier=to sink a lead weight|
precarious|17|Not safe or steady, and likely to fall or fail.|la:prex=prayer>la:precarius=got by begging|
preposterous|16|Completely absurd.|la:praeposterus=back to front|
propaganda|18|Biased information spread to promote a cause.|la:propagare=to spread>la:propaganda=to be spread|From a committee of cardinals in charge of foreign missions.
quintessence|15|The purest or most perfect example of something.|la:quinta essentia=fifth element>fro:quinte essence|After earth, air, fire and water, the stuff the stars were made of.
radical|14|Going to the root of things, or wanting complete change.|la:radix=root>la:radicalis=of the root|
radish|0|A small, crisp root vegetable with a peppery taste.|la:radix>ang:rædic|
eradicate|15|To get rid of something completely.|la:radix>la:eradicare=to pull up by the root|
radius|16|The distance from the centre of a circle to its edge.|la:radius=spoke, ray|
ray|14|A narrow beam of light or energy.|la:radius>fro:rai|
rostrum|16|A platform for someone speaking in public.|la:rostrum=beak|The speakers' platform in Rome was decorated with the beaks of captured ships.
scruple|14|A doubt about whether something is morally right.|la:scrupulus=small sharp stone>fro:scrupule|Like a pebble in the shoe of your conscience.
segregate|16|To keep groups of people or things apart.|la:grex=flock>la:segregare=to set apart from the flock|
gregarious|17|Fond of being with other people.|la:grex>la:gregarius=of a flock|
egregious|16|Shockingly bad.|la:grex>la:egregius=standing out from the flock|It was a compliment until people began using it sarcastically.
congregation|14|The people gathered for a religious service.|la:grex>la:congregare=to herd together>la:congregatio|
seminar|19|A class or meeting for discussing a subject.|la:semen=seed>la:seminarium=seed bed>de:Seminar|
disseminate|17|To spread information widely.|la:semen>la:disseminare=to scatter seed|
stimulus|17|Something that causes a reaction or activity.|la:stimulus=goad|
subtle|14|So slight or delicate that it is hard to notice.|la:subtilis=finely woven>fro:soutil|
supercilious|16|Behaving as if you are better than others.|la:supercilium=eyebrow>la:superciliosus|Picture one raised eyebrow.
tandem|18|A bicycle for two riders, one behind the other.|la:tandem=at length|A pun: at length was said of time, never of horses in a line.
text|14|Written or printed words.|la:texere=to weave>la:textus=something woven>fro:texte|
textile|17|Woven or knitted cloth.|la:texere>la:textilis=woven|
tissue|14|A soft paper handkerchief, or the material living things are made of.|la:texere>fro:tissu=woven cloth|
urbane|16|Polite, confident and polished.|la:urbs=city>la:urbanus=of the city|
suburb|14|A district where people live on the edge of a city.|la:urbs>la:suburbium=below the city>fro:suburbe|
vacuum|16|A space with nothing in it, not even air.|la:vacuus=empty>la:vacuum|
vegetable|15|A plant, or part of one, eaten as food.|la:vegetabilis=able to live and grow|
ventilate|15|To let fresh air into a place.|ine:*h₂wéh₁n̥ts=wind>la:ventus=wind>la:ventilare=to fan|
vine|14|A climbing plant, especially one that bears grapes.|la:vinum>la:vinea=vineyard>fro:vigne|
virus|14|A tiny agent that spreads disease by multiplying in living cells.|la:virus=poison, slime|
virtue|13|Moral goodness, or a good quality.|la:vir=man>la:virtus=manliness, courage>fro:vertu|
volume|14|A book, the space something fills, or how loud a sound is.|la:volvere=to roll>la:volumen=scroll>fro:volume|Books were rolls before they had pages.
revolution|14|The overthrow of a government, or one complete turn.|la:volvere>la:revolvere=to roll back>la:revolutio>fro:revolucion|
vote|15|A formal choice made in an election or meeting.|la:votum=vow|
vulgar|14|Rude, coarse or lacking good taste.|la:vulgus=common people>la:vulgaris|
album|17|A collection of recorded songs, or a book for keeping photographs.|la:albus=white>la:album=white tablet|Roman public notices were written on whitened boards.
alibi|18|Proof that someone was elsewhere when a crime took place.|la:alibi=elsewhere|
alumnus|17|A former student of a school or university.|la:alumnus=foster child|
aquarium|19|A glass tank or building where fish are kept.|la:aqua=water>la:aquarium|
bugle|14|A simple brass horn used for military signals.|la:bos>la:buculus=young ox>fro:bugle|The first bugles were ox horns.
circus|14|A travelling show with acrobats and clowns.|la:circus=ring|
circle|14|A perfectly round shape.|la:circus>la:circulus=little ring>fro:cercle|
coin|14|A flat piece of metal used as money.|la:cuneus=wedge>fro:coing=wedge, die|The wedge-shaped die gave its name to the metal it stamped.
crescent|14|A curved shape like the new moon.|la:crescere=to grow>fro:creissant=growing|
curriculum|19|The subjects taught in a school or course.|la:currere=to run>la:curriculum=racecourse|
current|13|Happening now, or a flow of water, air or electricity.|la:currere>fro:corant=running|
delirium|16|A confused state of mind, often caused by fever.|la:lira=furrow>la:delirare=to leave the furrow>la:delirium|Picture an ox wandering off with the plough.
dexterity|16|Skill in using the hands.|la:dexter=on the right>la:dexteritas|
doctor|14|Someone trained to treat sick people.|la:docere=to teach>la:doctor=teacher>fro:doctour|
forensic|17|Using science to investigate crime.|la:forum=marketplace, court>la:forensis=of the forum|
grain|13|The seed of a cereal such as wheat, or a tiny hard piece.|la:granum=grain>fro:grain|
garnet|14|A dark red gemstone.|la:granum>la:granatum=full of seeds>fro:grenat|The red stones look like pomegranate seeds.
pomegranate|14|A round fruit packed with juicy red seeds.|la:granum>la:granatum>fro:pome grenate=seedy apple|
inoculate|15|To protect someone from a disease with a vaccine.|la:oculus=eye>la:inoculare=to graft a bud|Gardeners did it before doctors.
investigate|16|To look into something carefully to find the facts.|la:vestigium=footprint>la:investigare=to track|
legend|14|An old, well-known story that may not be true.|la:legere=to read>ml:legenda=things to be read>fro:legende|
miracle|12|A wonderful event that seems impossible to explain.|la:mirari=to wonder at>la:miraculum>fro:miracle|
canine|17|To do with dogs, or a pointed tooth.|ine:*ḱwṓ=dog>la:canis=dog>la:caninus|
equinox|14|One of two days a year when day and night are about equal.|ine:*nókʷts=night>la:nox=night>la:aequinoctium=equal night|
nocturnal|15|Active or happening at night.|la:nox>la:nocturnus>la:nocturnalis|
solar|15|To do with the sun.|ine:*sóh₂wl̥=sun>la:sol=sun>la:solaris|
century|16|A period of a hundred years.|ine:*ḱm̥tóm=hundred>la:centum=hundred>la:centuria=group of a hundred|
paternal|15|To do with being a father.|ine:*ph₂tḗr=father>la:pater=father>la:paternus|
patron|14|Someone who supports an artist or cause, or a regular customer.|la:pater>la:patronus=protector>fro:patron|
fraternity|14|Brotherhood, or a social club for male students.|ine:*bʰréh₂tēr=brother>la:frater=brother>la:fraternitas>fro:fraternité|
lupus|14|A long-term illness in which the body attacks its own tissues.|ine:*wĺ̥kʷos=wolf>la:lupus=wolf|Doctors compared the sores to a wolf's bite.
regal|14|Fit for a king or queen.|ine:*h₃rḗǵs=king>la:rex=king>la:regalis|
agriculture|15|The work of growing crops and raising animals.|ine:*h₂éǵros=field>la:ager=field>la:agricultura|
excerpt|15|A short piece taken from a book, film or piece of music.|ine:*kerp-=to pluck>la:carpere=to pluck>la:excerpere=to pluck out|
map|16|A drawing that shows where places are.|la:mappa=napkin>ml:mappa mundi=cloth of the world|
inch|0|A length of one twelfth of a foot, or 2.54 centimetres.|la:uncia=twelfth part>ang:ynce|
ounce|14|A unit of weight, about 28 grams.|la:uncia>fro:unce|Inch and ounce are one Latin word, borrowed twice.
wall|0|An upright structure that encloses or divides a space.|la:vallum=rampart>ang:weall|
kitchen|0|A room where food is cooked.|la:coquina=kitchen>ang:cycene|
lobster|0|A large sea creature with a hard shell and two big claws.|la:locusta=locust>ang:loppestre|Probably. To the Romans, lobsters and locusts shared a name.

## greek
disaster|16|A sudden event that causes great damage or suffering.|ine:*h₂stḗr=star>grc:astḗr=star>grc:ástron=star>la:astrum=star>it:disastro=ill-starred>fr:désastre|Bad luck was blamed on badly placed stars.
asterisk|14|The star-shaped symbol *.|ine:*h₂stḗr>grc:astḗr>grc:asterískos=little star|
astronaut|20|Someone trained to travel in space.|ine:*h₂stḗr>grc:astḗr>grc:ástron|Star plus nautes, sailor.
cycle|14|A series of events that repeats, or a bicycle.|ine:*kʷékʷlos=wheel>grc:kýklos=wheel, circle>la:cyclus|
synonym|15|A word that means the same as another.|ine:*h₁nómn̥>grc:ónoma=name>grc:synṓnymon=having the same name|
anonymous|16|Without a name, or by someone unknown.|ine:*h₁nómn̥>grc:ónoma>grc:anṓnymos=without a name|
cardiac|15|To do with the heart.|ine:*ḱerd->grc:kardía=heart>grc:kardiakós|
octopus|18|A soft sea animal with eight arms.|ine:*pṓds>grc:poús=foot>grc:oktṓpous=eight-footed|Since it is Greek, the learned plural would be octopodes.
butter|0|A soft yellow food made by churning cream.|ine:*gʷṓws>grc:boûs=cow>grc:boútyron=cow cheese>la:butyrum>ang:butere|
idea|14|A thought, plan or suggestion.|ine:*weyd->grc:idéa=form, the look of a thing|
history|14|The study of the past.|ine:*weyd->grc:historía=finding out by asking>la:historia|
story|13|An account of events, real or made up.|ine:*weyd->grc:historía>la:historia>fro:estorie|History and story were one word until they split.
pyre|17|A pile of wood for burning a dead body.|ine:*péh₂wr̥=fire>grc:pŷr=fire>grc:pyrá=hearth|
hydrogen|18|The lightest chemical element, a gas that burns easily.|ine:*wódr̥=water>grc:hýdōr=water>fr:hydrogène=water-maker|Burn it and you get water.
galaxy|14|A huge group of stars held together by gravity.|ine:*ǵlákts>grc:gála=milk>grc:galaxías=milky circle|Every galaxy is a milky way.
pentagon|16|A shape with five sides.|ine:*pénkʷe=five>grc:pénte=five>grc:pentágōnon|
school|0|A place where children are taught.|grc:skholḗ=leisure>la:schola>ang:scol|Greeks with free time spent it on learning. Or said they did.
planet|12|A large round body that travels around a star.|grc:planḗtēs=wanderer>la:planeta|Planets are the lights that do not keep their place among the stars.
sarcasm|16|Saying the opposite of what you mean in order to mock.|grc:sárx=flesh>grc:sarkázein=to tear flesh|
sarcophagus|17|A stone coffin.|grc:sárx>grc:sarkophágos=flesh-eating|Coffins were made of a limestone thought to consume the body.
hippopotamus|16|A huge, thick-skinned African animal that lives near water.|grc:hippopótamos=river horse>la:hippopotamus|
philosophy|14|The study of knowledge, truth and how to live.|grc:philosophía=love of wisdom>la:philosophia|
music|13|Sounds arranged in a pleasing or expressive way.|grc:Moûsa=Muse>grc:mousikḗ=art of the Muses>la:musica|
museum|17|A building where important objects are kept and shown.|grc:Moûsa>grc:mouseîon=shrine of the Muses>la:museum|
panic|17|Sudden, uncontrollable fear.|grc:Pā́n=the god Pan>grc:panikós=of Pan>fr:panique|Pan was blamed for sudden fear in lonely places.
echo|14|A sound heard again after bouncing off a surface.|grc:ēkhṓ=sound|In myth, Echo was a nymph who faded until only her voice was left.
nausea|15|The feeling that you are going to be sick.|grc:naûs=ship>grc:nausía=seasickness>la:nausea|
nautical|16|To do with ships and sailing.|grc:naûs>grc:nautikós=of sailors|
democracy|16|Government by the people, usually through elections.|grc:dêmos=people>grc:dēmokratía=rule by the people>fr:démocratie|
dinosaur|19|An extinct reptile, often huge, from millions of years ago.|grc:deinós=terrible|Richard Owen joined it to sauros, lizard, in the 1840s.
telephone|19|A device for talking to someone far away.|grc:phōnḗ=voice, sound|Tele means "far".
symphony|13|A long piece of music for a full orchestra.|grc:phōnḗ>grc:symphōnía=sounding together>la:symphonia|
marathon|19|A running race of about 42 kilometres, or 26 miles.|grc:márathon=fennel>grc:Marathṓn=a Greek town|The town was probably named for the fennel growing there. The race is named for the messenger legend.
atom|15|The smallest unit of a chemical element.|grc:átomos=uncuttable>la:atomus|A fine name until 1917 or so.
comet|0|A ball of ice and dust that grows a bright tail near the sun.|grc:komḗtēs=long-haired>la:cometa|
crocodile|14|A large reptile with long jaws that lives in rivers.|grc:krokódilos=lizard>la:crocodilus|
rhinoceros|14|A large, thick-skinned animal with one or two horns on its nose.|grc:rhinókerōs=nose horn>la:rhinoceros|
gymnasium|16|A hall equipped for exercise and sport.|grc:gymnós=naked>grc:gymnásion=training ground>la:gymnasium|Greek athletes trained with nothing on.
idiot|14|A very foolish person.|grc:idiṓtēs=private citizen>la:idiota|Someone who took no part in public life.
tragedy|14|A very sad event, or a play that ends unhappily.|grc:tragōidía=goat song>la:tragoedia|No one is certain where the goat came in.
treasure|12|A store of gold, jewels or other precious things.|grc:thēsaurós=storehouse>la:thesaurus>fro:tresor|
thesaurus|19|A book that lists words with similar meanings.|grc:thēsaurós>la:thesaurus|A treasury, but of words.
cemetery|14|A place where the dead are buried.|grc:koimētḗrion=sleeping place>la:coemeterium|
church|0|A building where Christians worship.|grc:kȳriakón=of the Lord>ang:cirice|
bishop|0|A senior Christian priest in charge of a district.|grc:epískopos=overseer>la:episcopus>ang:biscop|
angel|0|A messenger of God, often pictured with wings.|grc:ángelos=messenger>la:angelus|
devil|0|An evil spirit, or the chief spirit of evil.|grc:diábolos=slanderer>la:diabolus>ang:deofol|
clinic|17|A place where people go for medical care or advice.|grc:klī́nē=bed>grc:klīnikós=at the bedside|
helicopter|19|An aircraft lifted by large spinning blades on top.|grc:hélix=spiral>fr:hélicoptère=spiral wing|It splits as helico + pter, not heli + copter.
utopia|16|An imaginary place where everything is perfect.|grc:tópos=place|Thomas More combined "not" and "place". It means nowhere.
grammar|14|The rules for how words are put together in a language.|grc:grámma=letter>grc:grammatikḗ=art of letters>la:grammatica>fro:gramaire|
glamour|18|Exciting beauty and charm.|grc:grámma>grc:grammatikḗ>la:grammatica|A Scots twist on grammar. Book learning looked like magic, and magic looked good.
cybernetics|20|The study of control and communication in animals and machines.|grc:kybernân=to steer>grc:kybernḗtēs=steersman|
govern|13|To rule a country and its people.|grc:kybernân>la:gubernare=to steer>fro:governer|Government and cybernetics share the same hand on the tiller.
sycophant|16|Someone who flatters powerful people to gain something.|grc:sȳkophántēs=one who shows the fig>la:sycophanta|The fig may have been a rude gesture. Even the Greeks were unsure.
hysteria|19|Wild, uncontrolled emotion or panic.|grc:hystéra=womb>grc:hysterikós|Greek doctors blamed the womb for almost everything.
academy|15|A school for special training, or a society of scholars or artists.|grc:Akadḗmeia=the grove where Plato taught>la:academia|
acrobat|19|A performer who does daring balancing and tumbling acts.|grc:akrobátēs=tiptoe walker>fr:acrobate|
acropolis|17|The fortified hill of an ancient Greek city.|grc:pólis=city>grc:akrópolis=city on the height|
police|15|The force that keeps order and deals with crime.|grc:pólis>grc:politeía=government>la:politia>fr:police|
politics|15|The activities involved in gaining power and governing.|grc:pólis>grc:politikós=of citizens|
metropolis|14|A very large and busy city.|grc:pólis>grc:mētrópolis=mother city>la:metropolis|
cosmopolitan|19|Made up of people from many countries, or at home anywhere.|grc:pólis>grc:kosmopolítēs=citizen of the world|
cosmos|17|The universe seen as an ordered whole.|grc:kósmos=order, adornment|
cosmetic|17|A product used to improve the look of the skin or face.|grc:kósmos>grc:kosmētikós=skilled in adornment|To the Greeks the universe was, above all, well arranged.
agony|14|Extreme pain or suffering.|grc:agṓn=contest>grc:agōnía=struggle>la:agonia|
protagonist|17|The main character in a story.|grc:agṓn>grc:prōtagōnistḗs=first actor|
allergy|20|A bad reaction of the body to something harmless to most people.|grc:állos=other>de:Allergie|
amethyst|13|A purple gemstone.|ine:*médʰu=honey, mead>grc:méthy=wine>grc:améthystos=not drunk>la:amethystus>fro:ametiste|The stone was said to keep its wearer sober.
anatomy|14|The structure of the body, or the study of it.|grc:anatomḗ=cutting up>la:anatomia|
anemone|16|A garden or woodland plant with cup-shaped flowers.|grc:ánemos=wind>grc:anemṓnē|
apology|16|A statement that you are sorry.|grc:apología=speech in defence|
archipelago|16|A group of many islands.|grc:pélagos=sea>it:arcipelago=chief sea|It meant the Aegean, then its many islands.
arctic|14|To do with the region around the North Pole.|ine:*h₂ŕ̥tḱos=bear>grc:árktos=bear>grc:arktikós=of the bear>la:arcticus|The bear is the constellation that circles the north.
athlete|15|Someone who competes in sports.|grc:âthlon=prize>grc:athlētḗs=contestant>la:athleta|
atlas|16|A book of maps.|grc:Átlas=Titan who held up the sky|His picture was on the front of early map books.
bible|14|The holy book of Christianity, or a leading book on a subject.|grc:býblos=papyrus>grc:biblíon=little book>la:biblia>fro:bible|
cactus|18|A spiny desert plant that stores water in its stem.|grc:káktos=cardoon>la:cactus|
character|14|The qualities that make someone who they are, or a person in a story.|grc:kharaktḗr=stamped mark>la:character|
charisma|19|A personal charm that attracts and inspires people.|grc:kháris=grace>grc:khárisma=gift of grace|
chameleon|14|A lizard that can change the colour of its skin.|grc:khamailéōn=ground lion>la:chamaeleon|
chorus|16|The repeated part of a song, or a large group of singers.|grc:khorós=dance in a ring>la:chorus|
choir|13|A group of people who sing together.|grc:khorós>la:chorus>fro:quer|
chronic|15|Lasting a long time or always coming back.|grc:khrónos=time>grc:khronikós=of time|
clone|20|An exact genetic copy of a living thing.|grc:klṓn=twig|Gardeners make a clone whenever they take a cutting.
critic|16|Someone who judges books, films or art, or who finds fault.|grc:krī́nein=to judge>grc:kritikós|
crisis|15|A time of great danger or difficulty.|grc:krī́nein>grc:krísis=decision|The turning point of an illness.
hypocrite|13|Someone who does not live by the values they claim to hold.|grc:hypokritḗs=stage actor>la:hypocrita>fro:ypocrite|
cynic|16|Someone who believes people act only out of selfishness.|ine:*ḱwṓ>grc:kýōn=dog>grc:kynikós=doglike>la:cynicus|
decade|15|A period of ten years.|ine:*déḱm̥>grc:déka=ten>grc:dekás=group of ten>la:decas>fro:decade|
diploma|17|A certificate showing that someone has finished a course.|grc:díplōma=folded paper>la:diploma|
diplomat|19|An official who represents a country abroad.|grc:díplōma>la:diploma>fr:diplomate|A diplomat carried folded letters from a king.
drama|16|A play, or an exciting series of events.|grc:drâma=deed>la:drama|
eclipse|13|The blocking of light from the sun or moon by another body.|grc:ékleipsis=failure to appear>la:eclipsis>fro:eclipse|
economy|16|The system of money, trade and industry in a place.|grc:oîkos=house>grc:oikonomía=household management>la:oeconomia|
ecology|19|The study of how living things relate to their surroundings.|grc:oîkos>de:Ökologie=study of the household|
parish|13|A district with its own church.|grc:oîkos>grc:paroikía=living beside>la:parochia>fro:paroisse|
ecstasy|14|A feeling of overwhelming joy.|grc:ékstasis=standing outside oneself>la:ecstasis>fro:extasie|
electric|17|Worked by the power that flows through wires.|grc:ḗlektron=amber>la:electricus=like amber|Rub amber and it pulls at feathers and hair.
enthusiasm|17|Eager interest and enjoyment.|grc:enthousiasmós=possession by a god|
epidemic|17|The rapid spread of a disease to many people.|grc:dêmos=people>grc:epidḗmios=among the people>fr:épidémique|
eureka|17|A cry of joy at a sudden discovery.|grc:heúrēka=I have found it|Archimedes is said to have shouted it from his bath.
fantasy|14|Something imagined that is far from real life.|grc:phaínein=to show>grc:phantasía=appearance>la:phantasia>fro:fantasie|
phantom|13|A ghost, or something seen that is not real.|grc:phaínein>grc:phántasma=apparition>la:phantasma>fro:fantosme|
phenomenon|16|A fact or event that can be observed, often a remarkable one.|grc:phaínein>grc:phainómenon=thing that appears>la:phaenomenon|
gorilla|19|The largest of the apes, found in African forests.|grc:Górillai=a tribe of hairy people|From a sailor's report made about 2,500 years ago.
halcyon|14|Peaceful and happy, usually of days gone by.|grc:alkyṓn=kingfisher>la:alcyon|The bird was thought to calm the winter sea for its nest.
helium|19|A very light gas used to fill balloons.|ine:*sóh₂wl̥>grc:hḗlios=sun|It was seen in sunlight before it was found on Earth.
hygiene|17|Keeping yourself and your surroundings clean to stay healthy.|grc:Hygíeia=goddess of health>fr:hygiène|
hypnosis|19|A sleep-like state in which a person is open to suggestion.|grc:hýpnos=sleep|
icon|16|A small picture on a screen, a holy image, or a famous symbol.|grc:eikṓn=image>la:icon|
iris|14|The coloured part of the eye, or a tall garden flower.|grc:îris=rainbow>la:iris|
idol|13|An image worshipped as a god, or a greatly admired person.|ine:*weyd->grc:eîdos=form>grc:eídōlon=image>la:idolum>fro:idole|
kaleidoscope|19|A tube of mirrors and coloured pieces that makes changing patterns.|grc:eîdos|Its inventor joined the Greek for beautiful, form and look.
labyrinth|14|A confusing network of paths.|grc:labýrinthos=maze>la:labyrinthus|
laconic|16|Using very few words.|grc:Lákōn=a Spartan>grc:Lakōnikós>la:Laconicus|Spartans were famous for using few words.
lethargy|14|A lack of energy or interest.|grc:lḗthē=forgetfulness>grc:lēthargía>la:lethargia|
machine|16|A device with moving parts that does a job.|grc:mēkhanḗ=device>la:machina>fr:machine|
mechanic|14|Someone who repairs engines and machines.|grc:mēkhanḗ>grc:mēkhanikós>la:mechanicus|
martyr|0|Someone who is killed or suffers for their beliefs.|grc:mártys=witness>la:martyr>ang:martyr|
mathematics|16|The study of numbers, shapes and patterns.|grc:máthēma=something learned>grc:mathēmatikós|
melancholy|14|A deep, lingering sadness.|grc:melankholía=black bile>la:melancholia>fro:melancolie|
mentor|18|An experienced person who guides and advises another.|grc:Méntōr=an adviser in the Odyssey|
metaphor|15|A way of describing one thing as if it were another.|grc:metaphorá=carrying across>la:metaphora|
meteor|15|A streak of light made by space rock burning up in the air.|grc:metéōron=thing high in the air>la:meteorum|
mystery|14|Something that is hard to explain or understand.|grc:mystḗrion=secret rite>la:mysterium|
narcotic|14|A drug that dulls pain and causes sleep.|grc:nárkē=numbness>grc:narkōtikós>fro:narcotique|
nectar|16|The sweet liquid that bees collect from flowers.|grc:néktar=drink of the gods>la:nectar|
nemesis|16|A long-standing enemy, or a downfall that is deserved.|grc:Némesis=goddess of retribution|
nostalgia|18|A fond longing for the past.|grc:nóstos=homecoming|A doctor coined it for homesick Swiss soldiers.
ocean|13|One of the vast bodies of salt water that cover most of the Earth.|grc:Ōkeanós=river around the world>la:oceanus>fro:occean|
odyssey|19|A long and eventful journey.|grc:Odysseús=hero of Homer's poem>grc:Odýsseia|
orchestra|17|A large group of musicians who play together.|grc:orkhḗstra=dancing floor>la:orchestra|
orchid|19|A plant with showy, unusually shaped flowers.|grc:órkhis=testicle>la:orchis|Dig one up and look at the roots.
oxygen|18|The gas in the air that we need to breathe.|grc:oxýs=sharp, acid>fr:oxygène=acid-maker|
oxymoron|17|A phrase that joins opposites, such as "deafening silence".|grc:oxýs>grc:oxýmōron=sharp and dull|The word is an example of itself.
parasite|16|A living thing that feeds on another.|grc:parásitos=guest at another's table>la:parasitus|
petroleum|16|Oil found underground and used to make fuel.|grc:pétra=rock>ml:petroleum=rock oil|
parsley|0|A herb with green, often curly leaves.|grc:pétra>grc:petrosélinon=rock celery>la:petroselinum>ang:petersilie|
plastic|17|A man-made material that can be moulded into many shapes.|grc:plássein=to mould>grc:plastikós>la:plasticus|
plaster|0|A paste that hardens to cover walls, or a sticky strip for a cut.|grc:plássein>grc:émplastron=dressing daubed on>la:emplastrum>ang:plaster|
poet|14|Someone who writes poems.|grc:poiētḗs=maker>la:poeta>fro:poete|
psyche|17|The human mind or soul.|grc:psȳkhḗ=breath, soul|
rhythm|16|A regular pattern of beats or movement.|grc:rhythmós=measured flow>la:rhythmus|
scandal|16|Behaviour that shocks people and causes outrage.|grc:skándalon=stumbling block>la:scandalum>fr:scandale|
skeleton|16|The frame of bones inside a body.|grc:skeletón=dried up|
siren|14|A loud warning sound, or a dangerously tempting woman in myth.|grc:Seirḗn=singer who lures sailors>la:Siren>fro:sereine|
squirrel|14|A small, bushy-tailed animal that climbs trees and eats nuts.|grc:skíouros=shadow tail>la:sciurus>fro:escureuil|An animal that sits in the shade of its own tail.
stoic|14|Someone who bears pain or trouble without complaint.|grc:stoá=porch>grc:stōikós>la:stoicus|The first Stoics taught on a painted porch in Athens.
strategy|19|A long-term plan for reaching a goal.|grc:stratēgía=generalship>fr:stratégie|
symposium|16|A meeting where experts discuss a subject.|grc:sympósion=drinking party>la:symposium|
theatre|14|A building where plays are performed.|grc:théātron=place for watching>la:theatrum>fro:theatre|
toxic|17|Poisonous.|grc:tóxon=bow>grc:toxikón=arrow poison>la:toxicum|
trophy|16|A cup or other prize for winning.|grc:tropḗ=turning, rout>grc:trópaion=monument at the turning point>la:trophaeum>fr:trophée|Set up where the enemy turned and ran.
zodiac|14|The band of sky divided into twelve star signs.|grc:zôion=animal>grc:zōidiakós=circle of little animals>la:zodiacus>fro:zodiaque|
zoo|19|A place where wild animals are kept for people to see.|grc:zôion|Short for zoological gardens.
dolphin|14|An intelligent sea mammal with a beak-like snout.|grc:delphís>la:delphinus>fro:daulphin|
patriot|16|Someone who loves and supports their country.|ine:*ph₂tḗr>grc:patḗr=father>grc:patriṓtēs=fellow countryman>la:patriota>fr:patriote|
lycanthrope|17|A werewolf.|ine:*wĺ̥kʷos>grc:lýkos=wolf>grc:lykánthrōpos=wolf-man|

## english
mouse|0|A small rodent with a long tail.|ine:*muHs>gem:*mūs>ang:mus|
head|0|The part of the body that holds the brain, eyes and mouth.|ine:*kaput>gem:*haubudą>ang:heafod|
guest|0|Someone invited to visit, or staying at a hotel.|ine:*gʰostis>gem:*gastiz>ang:giest|
wheel|0|A round object that turns to move a vehicle or machine.|ine:*kʷékʷlos>gem:*hwehwlaz>ang:hweol|
star|0|A huge ball of burning gas seen as a point of light at night.|ine:*h₂stḗr>gem:*sternǭ>ang:steorra|
mother|0|A female parent.|ine:*méh₂tēr>gem:*mōdēr>ang:modor|
tooth|0|One of the hard white parts in the mouth used for biting.|ine:*h₃dónts>gem:*tanþs>ang:toþ|
name|0|The word by which someone or something is known.|ine:*h₁nómn̥>gem:*namô>ang:nama|
heart|0|The organ that pumps blood around the body.|ine:*ḱerd->gem:*hertô>ang:heorte|
foot|0|The part of the leg you stand on.|ine:*pṓds>gem:*fōts>ang:fot|
cow|0|A large female farm animal kept for milk.|ine:*gʷṓws>gem:*kōz>ang:cu|
wit|0|Quick, clever humour or intelligence.|ine:*weyd->gem:*witją=knowledge>ang:witt|
fire|0|Burning that gives off heat, light and flames.|ine:*péh₂wr̥>gem:*fōr>ang:fyr|
water|0|The clear liquid that falls as rain and fills rivers and seas.|ine:*wódr̥>gem:*watōr>ang:wæter|
otter|0|A sleek, fish-eating mammal that swims well.|ine:*wódr̥>gem:*utraz=water animal>ang:otor|
milk|0|The white liquid that female mammals make to feed their young.|gem:*meluks>ang:meolc|
five|0|The number after four.|ine:*pénkʷe>gem:*fimf>ang:fif|
yoke|0|A wooden bar that joins two animals so they can pull together.|ine:*yewg->gem:*juką>ang:geoc|
moon|0|The round body that circles the Earth and shines at night.|ine:*mḗh₁n̥s=moon, month>gem:*mēnô=moon>ang:mona|
month|0|One of the twelve parts of a year.|ine:*mḗh₁n̥s>gem:*mēnōþs=month>ang:monaþ|
short|0|Not long or not tall.|ine:*(s)ker-=to cut>gem:*skurtaz=cut off>ang:sceort|
shirt|0|A piece of clothing for the upper body, often with a collar.|ine:*(s)ker->gem:*skurtijǭ=short garment>ang:scyrte|
lord|0|A nobleman, or someone with power over others.|gem:*hlaibaz=bread>ang:hlaf=loaf>ang:hlaford=loaf guardian|
lady|0|A polite word for a woman, or the title of a noblewoman.|gem:*hlaibaz>ang:hlaf>ang:hlæfdige=loaf kneader|
daisy|0|A small flower with white petals and a yellow centre.|ang:dæges eage=day's eye|The flower opens in the morning and closes at dusk.
world|0|The Earth and everyone and everything on it.|gem:*weraz=man>ang:weorold=age of man|
werewolf|0|A person in stories who turns into a wolf at full moon.|gem:*weraz>ang:werewulf=man-wolf|
gospel|0|The teachings of Jesus, or something taken as completely true.|ang:godspel=good news|
barn|0|A large farm building for storing crops or sheltering animals.|ang:bereærn=barley house|
starboard|0|The right side of a ship when facing forward.|ang:steorbord=steering side|Boats were steered with an oar on the right.
sheriff|0|An official who enforces the law in a county.|ang:scirgerefa=shire officer|
stirrup|0|A metal loop that holds a horse rider's foot.|ang:stigrap=climbing rope|
cobweb|14|An old, dusty spider's web.|ang:atorcoppe=poison head, a spider>enm:coppe=spider|
weird|0|Very strange.|ang:wyrd=fate|Shakespeare's weird sisters were fateful, not strange.
silly|0|Foolish in a harmless or playful way.|ang:gesælig=blessed, happy|It slid from blessed to innocent to pitiable to foolish.
deer|0|A graceful, hoofed wild animal whose males usually have antlers.|gem:*deuzą=animal>ang:deor=any animal|
garlic|0|A strong-smelling bulb used to flavour food.|ang:garleac=spear leek|
walnut|0|A wrinkled nut in a hard, round shell.|gem:*walhaz=foreigner>ang:wealhhnutu=foreign nut|
Welsh|0|To do with Wales, its people or their language.|gem:*walhaz>ang:wælisc=foreign|The Welsh call themselves Cymry, roughly "fellow countrymen".
bonfire|15|A large outdoor fire.|enm:bonefire=fire of bones|
neighbour|0|Someone who lives near you.|ang:neahgebur=near dweller|
goodbye|16|What you say when you leave.|enm:God be with ye=a blessing|
woman|0|An adult female person.|ang:wif=woman>ang:wifmann=female person|
wife|0|A married woman, in relation to her partner.|ang:wif|
midwife|14|Someone trained to help women give birth.|ang:wif>enm:midwif=with the woman|
Wednesday|0|The day after Tuesday.|ang:Wodnesdæg=Woden's day|
Friday|0|The day after Thursday.|ang:Frigedæg=Frigg's day|
elbow|0|The joint in the middle of the arm.|ang:elnboga=arm bend|
eleven|0|The number after ten.|gem:*ainalif=one left>ang:endleofan|One left over after you have counted ten.
nostril|0|One of the two openings in the nose.|ang:nosþyrl=nose hole|
bridal|0|To do with a bride or a wedding.|ang:brydealo=bride ale|A wedding party, named for the drinks.
gossip|0|Casual talk about other people's lives.|ang:godsibb=godparent|Close friends who had things to tell each other.
yard|0|An enclosed area of ground beside a building.|gem:*gardaz=enclosure>ang:geard=fenced ground|
daughter|0|Someone's female child.|ine:*dʰugh₂tḗr=daughter>gem:*duhtēr>ang:dohtor|
brother|0|A male who has the same parents as you.|ine:*bʰréh₂tēr>gem:*brōþēr>ang:broþor|
father|0|A male parent.|ine:*ph₂tḗr>gem:*fadēr>ang:fæder|
sister|0|A female who has the same parents as you.|ine:*swésōr=sister>gem:*swestēr>ang:sweostor|
night|0|The dark time between sunset and sunrise.|ine:*nókʷts>gem:*nahts>ang:niht|
sun|0|The star that gives the Earth light and heat.|ine:*sóh₂wl̥>gem:*sunnǭ>ang:sunne|
Sunday|0|The day after Saturday, and a day of rest for many.|ang:sunne>ang:sunnandæg=sun's day|
Monday|0|The day after Sunday.|ang:mona>ang:monandæg=moon's day|
Tuesday|0|The day after Monday.|ang:Tiwesdæg=Tiw's day|Tiw was a god of war.
Thursday|0|The day after Wednesday.|ang:Þunresdæg=Thunor's day|The English name for Thor.
Saturday|0|The day after Friday.|ang:Sæternesdæg=Saturn's day|The one weekday that kept its Roman god.
three|0|The number after two.|ine:*tréyes=three>gem:*þrīz>ang:þrie|
two|0|The number after one.|ine:*dwóh₁=two>gem:*twai>ang:twa|
ten|0|The number after nine.|ine:*déḱm̥>gem:*tehun>ang:tien|
seven|0|The number after six.|ine:*septḿ̥>gem:*sebun>ang:seofon|
eight|0|The number after seven.|ine:*oḱtṓw>gem:*ahtōu>ang:eahta|
hundred|0|Ten times ten, or 100.|ine:*ḱm̥tóm>gem:*hundą>ang:hundred|
wolf|0|A wild animal of the dog family that hunts in packs.|ine:*wĺ̥kʷos>gem:*wulfaz>ang:wulf|
hound|0|A dog used for hunting.|ine:*ḱwṓ>gem:*hundaz>ang:hund|
bear|0|A large, heavy wild animal with thick fur.|gem:*berô=the brown one>ang:bera|Hunters may have avoided the animal's true name.
mead|0|An alcoholic drink made from honey.|ine:*médʰu>gem:*meduz>ang:medu|
knee|0|The joint in the middle of the leg.|ine:*ǵónu=knee>gem:*knewą>ang:cneow|
red|0|The colour of blood.|ine:*h₁rewdʰ-=red>gem:*raudaz>ang:read|
rust|0|The reddish-brown coating that forms on damp iron.|ine:*h₁rewdʰ->gem:*rustaz>ang:rust|
queen|0|A woman who rules a country, or the wife of a king.|ine:*gʷḗn=woman>gem:*kwēniz=woman, wife>ang:cwen|
loaf|0|Bread baked in one piece.|ang:hlaf|
butterfly|0|An insect with large, often colourful wings.|ang:butere>ang:buterfleoge=butter fly|
breakfast|15|The first meal of the day.|enm:brekefast=break the fast|
hussy|16|An old insult for a woman seen as bold or immoral.|enm:huswif=housewife|
blood|0|The red liquid that flows around the body.|gem:*blōþą>ang:blod|
bless|0|To ask for God's favour or protection for someone.|gem:*blōþą>ang:blod>ang:bletsian=to mark with blood|
fear|0|The feeling of being in danger.|ang:fær=sudden danger|
girl|13|A female child.|enm:gerle=child of either sex|
harvest|0|The gathering of ripe crops.|ine:*kerp->gem:*harbistaz=autumn>ang:hærfest=autumn|
whole|0|Complete, with nothing missing.|gem:*hailaz=whole, healthy>ang:hal|
holy|0|Sacred, or connected with God.|gem:*hailaz>gem:*hailagaz>ang:halig|
holiday|0|A day or period of rest from work or school.|ang:halig>ang:haligdæg=holy day|
health|0|The condition of the body and mind.|gem:*hailaz>gem:*hailiþō>ang:hælþ|
knight|0|A soldier on horseback in the Middle Ages, or a man titled "Sir".|gem:*knehtaz>ang:cniht=boy, servant|
meat|0|The flesh of an animal eaten as food.|gem:*matiz=food>ang:mete=food|
mermaid|14|A sea creature in stories, half woman and half fish.|ang:mere=sea, lake>enm:mermayde|
naughty|14|Badly behaved, usually of a child.|ang:nawiht=nothing>enm:naughty=having nothing|
nightmare|13|A frightening dream.|gem:*marǭ>ang:mare=evil spirit>enm:nightmare|The mare was a goblin that sat on your chest, not a horse.
nickname|15|An informal name used instead of a real one.|enm:ekename=additional name|An eke name was misheard as a neke name.
newt|15|A small, lizard-like animal that lives in water and on land.|ang:efeta>enm:ewte|An ewt became a newt.
adder|0|A small venomous snake.|gem:*nadrǭ=snake>ang:nædre=snake|A nadder became an adder, the same slip in reverse.
orchard|0|A piece of land where fruit trees are grown.|ang:ortgeard|
sad|0|Unhappy.|gem:*sadaz=full, sated>ang:sæd=full|
shepherd|0|Someone who looks after sheep.|ang:sceaphierde=sheep herder|
shrewd|14|Good at judging people and situations.|enm:schrewed=wicked|
spider|0|A small creature with eight legs that often spins webs.|gem:*spinnaną=to spin>ang:spiþra=spinner|
spinster|14|An old-fashioned word for an unmarried woman.|gem:*spinnaną>ang:spinnan>enm:spinnestere=woman who spins|
starve|0|To suffer or die from lack of food.|gem:*sterbaną>ang:steorfan=to die|
steward|0|Someone who looks after passengers, an event or a property.|ang:stigweard=house guard|
tide|0|The regular rise and fall of the sea.|gem:*tīdiz=time>ang:tid=time|Yuletide still has the old meaning.
tidy|13|Neat and in order.|ang:tid>enm:tidy=timely|
town|0|A place with many buildings, larger than a village.|gem:*tūną=fence>ang:tun=enclosure|
wedlock|0|The state of being married.|ang:wedlac=giving of a pledge|
wind|0|Moving air.|ine:*h₂wéh₁n̥ts>gem:*windaz>ang:wind|
worm|0|A long, thin, soft animal with no legs.|gem:*wurmiz=serpent>ang:wyrm=serpent, dragon|
write|0|To put words on paper or a screen.|gem:*wrītaną=to scratch>ang:writan=to scratch, to write|
bridegroom|0|A man on his wedding day.|ang:brydguma=bride man|The guma, a man, was later mistaken for a groom.
acre|0|An area of land of 4,840 square yards, or about 4,047 square metres.|ine:*h₂éǵros>gem:*akraz>ang:æcer=field|
apple|0|A round, crisp fruit with red, green or yellow skin.|gem:*aplaz>ang:æppel=any fruit|
Easter|0|The Christian festival that marks Jesus rising from the dead.|ang:Eastre=a spring festival|
Lent|0|The forty days before Easter, when many Christians fast.|ang:lencten=spring|The days lengthen.
Christmas|0|The Christian festival of the birth of Jesus, on 25 December.|grc:Khristós=anointed>la:Christus>ang:Crist>ang:Cristesmæsse=Christ's mass|
thing|0|An object, or anything you do not name exactly.|gem:*þingą=assembly>ang:þing=meeting|Iceland's parliament is still called the Althing.
soon|0|In a short time from now.|ang:sona=at once|
stool|0|A seat with no back or arms.|gem:*stōlaz=chair>ang:stol=seat|

## norse
fellow|0|A man, or someone in the same position as you.|ine:*peḱu->non:fé=cattle, money>non:félagi=one who puts down money|A business partner, long before he was jolly good.
egg|14|The rounded object a bird lays, from which its young hatch.|ine:*h₂ōwyóm>non:egg|It pushed out the native English word, which was ey.
skirt|13|A piece of clothing that hangs from the waist.|ine:*(s)ker->gem:*skurtijǭ>non:skyrta=shirt|Shirt and skirt began as the same garment.
window|13|An opening in a wall, fitted with glass to let in light.|non:vindauga=wind eye|
husband|0|A married man, in relation to his partner.|non:húsbóndi=householder|
sky|13|The space you see above the Earth.|non:ský=cloud|
knife|0|A tool with a sharp blade for cutting.|non:knífr|
happy|14|Feeling or showing pleasure.|non:happ=luck>enm:hap=chance|Perhaps, mishap and happen all come from the same word.
ugly|13|Unpleasant to look at.|non:uggr=fear>non:uggligr=dreadful|
berserk|19|Out of control with anger or excitement.|non:berserkr=bear shirt|Warriors said to fight in bearskin, or in the shape of bears.
ransack|13|To search a place roughly, or to rob it and leave a mess.|non:rannsaka=to search a house|
law|0|A rule made by a government that everyone must obey.|non:lag=something laid down|
anger|13|The strong feeling you have when something seems wrong or unfair.|non:angr=grief|
cake|13|A sweet baked food made from flour, eggs, sugar and fat.|non:kaka|
gift|13|Something given to someone, or a natural talent.|non:gipt|
they|12|The people or things already mentioned.|non:þeir|Even the pronouns were borrowed.
steak|15|A thick slice of meat, usually beef.|non:steik=roasted on a stick|
reindeer|14|A deer with large antlers that lives in cold northern lands.|non:hreindýri|
awkward|14|Clumsy, embarrassing or difficult to deal with.|non:ǫfugr=turned backwards|
geyser|18|A natural spring that shoots hot water and steam into the air.|is:geysir=gusher|Named after one hot spring in Iceland, Geysir.
saga|18|A long story of heroic deeds or many events.|non:saga=something said|
troll|17|An ugly cave-dwelling creature in Scandinavian stories.|non:troll|
ski|18|One of a pair of long, narrow strips for gliding over snow.|non:skíð=split wood>no:ski|
fjord|17|A long, narrow inlet of the sea between steep cliffs.|non:fjǫrðr>no:fjord|
krill|20|Tiny, shrimp-like sea animals eaten by whales.|no:krill=young fish|
tungsten|18|A very hard metal with an extremely high melting point.|sv:tungsten=heavy stone|
ombudsman|20|An official who looks into complaints against organisations.|non:umboðsmaðr=commissioned man>sv:ombudsman|
smorgasbord|19|A buffet of many dishes, or a wide variety of things.|sv:smörgåsbord=sandwich table|
birth|13|The moment when a baby comes out of its mother.|non:byrðr|
bag|13|A soft container for carrying things.|non:baggi=bundle|
bask|14|To lie and enjoy warmth or attention.|non:baðask=to bathe oneself|
blunder|14|A stupid or careless mistake.|non:blunda=to shut the eyes|
call|0|To shout, to telephone or to give a name to.|non:kalla|
club|13|A group that meets to share an interest, or a heavy stick.|non:klubba|
crawl|14|To move along on hands and knees.|non:krafla|
die|12|To stop living.|non:deyja|
dirt|13|Mud, dust or anything that makes things unclean.|non:drit=excrement|
dregs|14|The last bits left at the bottom of a drink.|non:dregg|
freckle|14|A small light-brown spot on the skin.|non:freknur|
get|13|To receive, fetch or obtain.|non:geta|
gust|16|A sudden strong rush of wind.|non:gustr|
hit|0|To strike someone or something.|non:hitta=to meet with|
ill|13|Sick or unwell.|non:illr=bad|
kid|13|A child, or a young goat.|non:kið=young goat|
kindle|13|To set alight, or to stir up a feeling.|non:kynda|
leg|13|One of the limbs used for standing and walking.|non:leggr|
loan|13|Money or an object that is lent.|non:lán|
loose|13|Not tight or firmly fixed.|non:lauss|
mire|14|Deep, sticky mud, or a difficult situation.|non:mýrr=bog|
mistake|14|Something done or understood wrongly.|non:mistaka=to take wrongly|
odd|14|Strange, or not divisible by two.|non:oddi=third or extra number|
outlaw|0|A criminal who is hiding from the law.|non:útlagi=one outside the law|
raft|14|A flat floating platform, often made of logs.|non:raptr=log|
raise|13|To lift up, or to bring up a child.|non:reisa|
root|0|The part of a plant that grows underground.|non:rót|
rotten|13|Decayed and gone bad.|non:rotinn|
scare|13|To frighten.|non:skirra=to frighten|
score|0|The points won in a game, or an old word for twenty.|non:skor=notch, twenty|Shepherds cut one notch in a stick for every twenty sheep.
seem|13|To appear to be.|non:sœma=to befit|
skill|12|The ability to do something well.|non:skil=distinction|
skin|0|The outer covering of the body.|non:skinn=hide|
slaughter|14|The killing of animals for food, or of many people.|non:slátr=butcher's meat|
sly|13|Clever in a secretive or dishonest way.|non:slœgr|
take|0|To get hold of something, or carry it with you.|non:taka|
trust|13|A firm belief that someone is honest and reliable.|non:traust=confidence|
Viking|19|A Scandinavian sea raider and trader of the 8th to 11th centuries.|non:víkingr=raider|
want|13|To wish for something.|non:vanta=to lack|
weak|13|Lacking strength.|non:veikr|
wing|12|The part of a bird, insect or aircraft that keeps it in the air.|non:vængr|
wrong|0|Not correct, or not morally right.|non:rangr=crooked|
Valhalla|18|The hall in Norse myth where the god Odin receives dead warriors.|non:Valhǫll=hall of the slain|
valkyrie|18|One of Odin's maidens who chose the warriors who would die in battle.|non:valkyrja=chooser of the slain|
rune|17|A letter of an ancient Germanic alphabet, often carved in stone.|non:rún=secret|
eider|18|A large northern sea duck known for its soft down.|non:æðr>is:æður|
moped|20|A light, low-powered motorcycle.|sv:moped=motor and pedals|
rutabaga|18|A large, round, yellow-fleshed root vegetable, also called swede.|sv:rotabagge=root bag|
slalom|20|A race down a winding course marked by poles.|no:slalåm=sloping track|
wassail|13|A festive toast, or spiced ale drunk at Christmas.|non:ves heill=be healthy|A toast, before it was a song.

## french
dandelion|14|A yellow wild flower whose seeds blow away in a fluffy ball.|ine:*h₃dónts>la:dens>fro:dent de lion=lion's tooth|Look at the jagged leaves. This map is shaped like its seed head.
chief|13|The leader of a group, or the most important.|ine:*kaput>la:caput>fro:chief=head|
chef|19|A professional cook, especially the head of a kitchen.|ine:*kaput>la:caput>fro:chief>fr:chef=head of the kitchen|Borrowed twice, 500 years apart.
achieve|14|To succeed in doing something through effort.|ine:*kaput>la:caput>fro:achever=to bring to a head|
cabbage|15|A round vegetable with thick, tightly packed leaves.|fro:caboche=head|
pedigree|15|The recorded ancestry of a person or animal.|ine:*pṓds>la:pes>fro:pied de grue=crane's foot|The branching lines on a family tree looked like a bird's footprint.
garden|13|A piece of land where flowers or vegetables are grown.|gem:*gardaz>fro:gardin|Yard stayed in England. Its cousin went to France and came back as garden.
mortgage|14|A loan for buying a home, with the home as security.|fro:mort gage=dead pledge|
curfew|14|A rule that people must be indoors by a certain time.|fro:cuevrefeu=cover the fire|An evening bell told people to put out their hearths.
sabotage|20|Deliberate damage done to stop something from working.|fr:sabot=wooden shoe>fr:saboter=to bungle|The tale of clogs thrown into machines is probably a later invention.
bureau|17|A writing desk with drawers, or an office or government department.|fro:burel=coarse cloth>fr:bureau=desk|The cloth covered a desk, the desk filled an office, the office ran a government.
denim|17|Strong cotton cloth used to make jeans.|fr:serge de Nîmes=cloth from Nîmes|
mayday|20|The international radio call for help from a ship or aircraft.|fr:m'aidez=help me|
etiquette|18|The rules of polite behaviour.|fro:estiquette=label>fr:étiquette|
ticket|16|A piece of paper or a code that lets you travel or enter.|fro:estiquette|
restaurant|19|A place where you can buy and eat a meal.|fr:restaurant=restoring|First a restoring broth, then the place that sold it.
puny|16|Small and weak.|fro:puisné=born later|
toilet|16|A bowl used for getting rid of body waste, or the room it is in.|fr:toile=cloth>fr:toilette=little cloth|The cloth on a dressing table, then dressing, then the room, then the fixture.
biscuit|14|A small, flat, crisp baked snack.|fro:bescuit=twice cooked|
souvenir|18|Something kept as a reminder of a place or event.|fr:souvenir=to remember|
parachute|18|A large piece of cloth that slows a fall through the air.|fr:parachute=guard against a fall|
camouflage|20|Colours or patterns that help something blend in and hide.|fr:camoufler=to disguise|
jeopardy|14|Danger of loss, harm or failure.|fro:jeu parti=divided game|An evenly balanced game could go either way.
silhouette|18|A dark outline of someone or something against a light background.|fr:Silhouette=a finance minister|Étienne de Silhouette was known for penny-pinching. A cheap paper portrait took his name.
chandelier|17|A large, branched light that hangs from a ceiling.|la:candela>fro:chandelier=candle holder>fr:chandelier|
escape|13|To get free from a place or danger.|la:cappa>fro:escaper=to slip out of one's cloak|Leave your pursuer holding only the cloak.
accompany|15|To go somewhere with someone.|la:companio>fro:compaignon>fro:acompaignier|
croissant|19|A flaky, buttery pastry in a curved shape.|la:crescere>fro:creissant>fr:croissant=crescent|
corridor|16|A long passage in a building, with doors to rooms.|la:currere>it:corridore=running place>fr:corridor|
grenade|16|A small bomb thrown by hand.|la:granum>la:granatum>fr:grenade=pomegranate|Round, and packed with seeds of powder.
foyer|19|The entrance hall of a theatre, hotel or other large building.|la:focus>fr:foyer=hearth|Theatre-goers went there to get warm.
fuel|13|Material burned to produce heat or power.|la:focus>fro:fouaille=firewood|
prestige|17|Respect and admiration won by success or status.|la:praestigium=illusion>fr:prestige=conjuring trick|
vignette|18|A short, vivid scene, or a small picture that fades at the edges.|la:vinum>la:vinea>fro:vigne>fr:vignette=little vine|Early books had vine leaves drawn around the page.
mirror|13|A piece of glass that reflects what is in front of it.|la:mirari>fro:mireor|
mirage|19|Something that seems to be there but is a trick of light and heat.|la:mirari>fr:mirage|
friar|13|A member of a religious order who lives by simple vows.|la:frater>fro:frere=brother|
apron|14|A garment worn over the front of clothes to keep them clean.|la:mappa>fro:naperon=little cloth|A napron was misheard as an apron.
napkin|15|A piece of cloth or paper for wiping your mouth and hands at meals.|la:mappa>fro:nape=tablecloth|
umpire|14|The person who makes sure the rules of a game are followed.|fro:nonper=not equal|A noumpere, the odd one out who settles a tie.
royal|14|To do with a king or queen.|la:rex>la:regalis>fro:roial|
parasol|17|A light umbrella that gives shade from the sun.|la:sol>it:parasole=shield from the sun>fr:parasol|
rouge|15|A red powder or cream for colouring the cheeks.|ine:*h₁rewdʰ->la:ruber=red>la:rubeus>fr:rouge=red|
ruby|14|A deep red gemstone.|la:ruber>ml:rubinus>fro:rubi|
adieu|14|A formal or literary goodbye.|fro:a dieu=to God|
ambulance|19|A vehicle that takes sick or injured people to hospital.|fr:hôpital ambulant=walking hospital>fr:ambulance|
bayonet|17|A blade fixed to the end of a rifle.|fr:Bayonne=a town in south-west France>fr:baïonnette|
bouquet|18|A bunch of flowers, or the smell of a wine.|fr:bouquet=little wood|
boutique|18|A small, fashionable shop.|grc:apothḗkē=storehouse>la:apotheca>fr:boutique|
apothecary|14|An old word for someone who made and sold medicines.|grc:apothḗkē>la:apotheca>ml:apothecarius>fro:apotecaire|
budget|15|A plan for how money will be spent.|la:bulga=leather bag>fro:bougette=little bag|Ministers still open the Budget.
butcher|13|Someone who cuts up and sells meat.|fro:bouchier=slaughterer of goats|
chauffeur|19|Someone paid to drive another person's car.|fr:chauffeur=stoker|Early steam cars had to be heated before they would go.
cliché|19|A phrase or idea used so often that it has lost its force.|fr:cliché=printing plate|A plate prints the same thing again and again.
coward|13|Someone who lacks the courage to face danger.|la:cauda=tail>fro:coart|Either the tail turned in flight or the one between the legs.
queue|19|A line of people waiting their turn.|la:cauda>fr:queue=tail|
crayon|17|A stick of coloured wax for drawing.|la:creta=chalk>fr:crayon|
danger|13|The possibility of harm or death.|la:dominus=lord>fro:dangier=power of a lord|
dame|13|A title for a woman, equal to "Sir" for a knight.|la:domina=lady>fro:dame|
dungeon|14|A dark underground prison in a castle.|fro:donjon=castle keep|It was the tallest tower before it was the deepest cell.
noise|13|A sound, especially a loud or unpleasant one.|grc:nausía>la:nausea>fro:noise=quarrel|Perhaps from the racket of seasick passengers.
entrepreneur|19|Someone who starts businesses and takes the risks.|fr:entreprendre=to undertake>fr:entrepreneur|
essay|16|A short piece of writing on one subject.|fr:essai=attempt|
farce|16|A comedy full of ridiculous situations, or an absurd event.|la:farcire=to stuff>fr:farce=stuffing|Comic scenes were stuffed between the serious ones.
gargoyle|13|A carved stone creature that spouts rainwater from a roof.|fro:gargouille=throat|It gargles rainwater off the roof.
grotesque|16|Ugly or distorted in a strange, unnatural way.|grc:krýptē=vault>it:grotta=cave>it:grottesco>fr:grotesque|Strange paintings were found in buried Roman rooms.
dessert|16|The sweet course at the end of a meal.|fr:desservir=to clear the table>fr:dessert|
hearse|14|A vehicle that carries a coffin to a funeral.|la:hirpex=large rake>fro:herce=harrow|
journey|13|The act of travelling from one place to another.|la:dies=day>la:diurnus=daily>fro:jornee=a day's travel|
journal|14|A daily record of events, or a serious magazine.|la:diurnus>fro:jornal=daily|
diary|16|A book for writing down daily events or appointments.|la:dies>la:diarium=daily record|
lieutenant|14|A junior military officer, or a deputy.|fro:lieu tenant=place holder|
lingerie|19|Women's underwear and nightclothes.|la:linum=flax>fr:linge=linen>fr:lingerie|
menu|19|A list of dishes, or of choices on a screen.|la:minutus=small>fr:menu=detailed list|
minute|14|A period of sixty seconds.|la:minutus>la:minuta>fro:minute|
migraine|14|A severe, throbbing headache, often with nausea.|grc:hēmikrānía=half the skull>la:hemicrania>fro:migraine|
mustard|13|A hot-tasting yellow or brown paste made from seeds.|la:mustum=new wine>fro:moustarde|The seeds were ground up with grape juice.
nuance|18|A very slight difference in meaning, feeling or colour.|la:nubes=cloud>fr:nuance=shade|
omelette|17|A dish of beaten eggs fried and often folded over a filling.|la:lamella=thin plate>fr:omelette|
parliament|13|The group of elected people who make a country's laws.|fro:parler=to speak>fro:parlement=a talk|
parlour|13|An old-fashioned sitting room for guests.|fro:parler>fro:parleor=room for talking|
pawn|14|The smallest chess piece, or someone used by others.|ine:*pṓds>la:pes>ml:pedo=foot soldier>fro:paon|
porcupine|15|A rodent covered in long, sharp quills.|fro:porc espin=spiny pig|
porpoise|14|A small, blunt-nosed sea mammal related to dolphins.|fro:porpois=pork fish|
poison|13|A substance that can kill or harm you.|la:potio=drink>fro:poison|
potion|14|A drink with medicinal or magical powers.|la:potio>fro:pocion|Poison and potion were once the same drink.
rendezvous|16|An arranged meeting, or the place where it happens.|fr:rendez-vous=present yourselves|
satchel|14|A bag with a long strap, often used for school books.|he:śaq>grc:sákkos>la:saccus>la:saccellus=little bag>fro:sachel|
sergeant|13|A military or police rank above corporal or constable.|la:servire=to serve>fro:sergent=servant|
surgeon|14|A doctor who performs operations.|grc:kheirourgós=hand worker>la:chirurgus>fro:cirurgien|
tennis|14|A game in which players hit a ball over a net with rackets.|fro:tenez=take that!|Probably the server's shout.
travel|14|To go from one place to another.|la:tripalium=torture frame of three stakes>fro:travailler=to toil|Medieval roads were hard work.
treacle|14|A thick, dark, sticky syrup made from sugar.|grc:thēriakḗ=cure for animal bites>la:theriaca>fro:triacle|
turquoise|14|A greenish-blue stone, or its colour.|fro:turqueise=Turkish stone|
venison|13|The meat of a deer.|la:venari=to hunt>la:venatio>fro:veneison|

## romance
alarm|14|A warning of danger, or sudden fear.|it:all'arme=to arms!>fro:alarme|
quarantine|17|A time spent apart from others to stop a disease from spreading.|it:quaranta=forty>it:quarantina=forty days|Ships waited offshore of Venice during outbreaks of plague.
bankrupt|16|Unable to pay what you owe.|it:banca=bench>it:banca rotta=broken bench|Moneylenders worked from a bench.
bank|15|A business that keeps and lends money.|it:banca|
volcano|17|A mountain that can erupt with lava, ash and gas.|la:Vulcanus=god of fire>it:vulcano|
influenza|18|An infectious illness with fever and aches, also called flu.|it:influenza=influence|Epidemics were put down to the influence of the stars.
fiasco|19|A complete and embarrassing failure.|it:fiasco=flask|Why a bottle came to mean a flop on stage is still a mystery.
vermicelli|17|Very thin pasta or noodles.|it:vermicelli=little worms|
piano|18|A large keyboard instrument with strings struck by hammers.|it:piano e forte=soft and loud|Unlike a harpsichord, it could play both.
ballot|16|A secret vote, or the paper used for it.|it:ballotta=little ball|Venetians voted by dropping balls into a box.
graffiti|19|Words or pictures drawn on walls in public places.|it:graffio=scratch>it:graffiti=scratchings|
confetti|19|Small bits of coloured paper thrown at weddings.|it:confetti=sweets|Italian carnival crowds threw sugared almonds, then paper.
zany|16|Amusingly odd.|it:Zanni=a stock clown|A Venetian form of Gianni, or Johnny.
umbrella|17|A folding cover on a stick that keeps off the rain.|la:umbra=shade>it:ombrello=little shade|Made for sun, not rain.
ghetto|17|A poor city area where one group is forced or expected to live.|it:ghetto=probably a foundry|The Jewish quarter of Venice was set up near an old foundry.
canyon|19|A deep valley with steep rock sides.|akk:qanû=reed>grc:kánna=reed>la:canna=reed, tube>es:cañón=tube|
cannon|15|A large, heavy gun that fired metal balls.|akk:qanû>grc:kánna>la:canna>it:cannone=big tube|
mosquito|16|A small flying insect whose bite itches and can spread disease.|es:mosca=fly>es:mosquito=little fly|
siesta|17|A short sleep taken in the early afternoon.|la:sexta=sixth hour>es:siesta|Six hours after dawn is noon.
vanilla|17|A sweet flavouring that comes from the pods of an orchid.|la:vagina=sheath>es:vainilla=little pod|
armadillo|16|An American animal covered in bony plates.|es:armadillo=little armoured one|
alligator|16|A large reptile like a crocodile, with a broader snout.|la:lacertus=lizard>es:el lagarto=the lizard|
cockroach|17|A flat brown insect that infests kitchens.|es:cucaracha|English speakers reshaped it into two words that they knew.
guerrilla|19|A fighter in a small, irregular force that makes surprise attacks.|es:guerra=war>es:guerrilla=little war|
cargo|17|Goods carried by a ship, aircraft or lorry.|cel:*karros=wagon>la:carrus=wagon>es:cargar=to load|
marmalade|16|A jam made from oranges or other citrus fruit.|grc:melímēlon=honey apple>pt:marmelada=quince jam|
flamingo|16|A tall pink wading bird with long legs.|pt:flamengo|
fetish|17|An unusually strong fixation, or an object thought to have magic power.|la:facticius=made by art>pt:feitiço=charm|
cobra|17|A venomous snake that spreads its neck into a hood.|la:colubra=snake>pt:cobra de capello=hooded snake|
salami|19|A spicy, salted sausage eaten cold in slices.|ine:*sal->la:sal>it:salame=salted meat|
cappuccino|20|Coffee topped with frothy milk.|la:cappa>it:cappuccio=hood>it:cappuccino=Capuchin friar|The coffee matches the brown of a Capuchin friar's robe.
espresso|20|Strong black coffee made by forcing hot water through ground beans.|it:espresso=pressed out|
lasagna|19|A baked dish of wide pasta sheets layered with sauce and cheese.|grc:lásana=pot stand>la:lasanum=cooking pot>it:lasagna|
spaghetti|19|Long, thin strings of pasta.|it:spago=string>it:spaghetti=little strings|
broccoli|17|A vegetable with green stalks and tightly packed flower buds.|it:brocco=shoot>it:broccoli=little shoots|
opera|17|A play in which most of the words are sung.|la:opera=work>it:opera|
paparazzi|20|Photographers who chase famous people for pictures.|it:Paparazzo=a photographer in La Dolce Vita|
malaria|18|A serious fever spread by mosquito bites.|it:mala aria=bad air|Marsh air got the blame until the mosquito was caught.
novel|16|A long, made-up story in book form.|la:novus=new>it:novella=new little story|
stanza|16|A group of lines in a poem.|it:stanza=room|
sonnet|16|A poem of fourteen lines.|la:sonus=sound>it:sonetto=little sound|
caprice|17|A sudden change of mind or behaviour, a whim.|it:capriccio=shiver>fr:caprice|
casino|18|A place where people gamble.|it:casa=house>it:casino=little house|
fresco|16|A picture painted on wet plaster.|it:fresco=fresh|The paint goes on while the plaster is fresh.
vendetta|19|A long and bitter feud.|la:vindicta=revenge>it:vendetta|
bandit|16|An armed robber, usually one of a gang.|it:bandito=banished|
ballerina|18|A female ballet dancer.|it:ballare=to dance>it:ballerina|
ballet|17|A graceful form of dance that tells a story to music.|it:ballare>it:balletto=little dance>fr:ballet|
balcony|17|A platform with a rail on the outside of a building.|it:balcone|
carnival|16|A public festival with parades, music and dancing.|it:carnevale=removal of meat|The last party before Lent.
cartoon|17|A funny drawing, or an animated film.|it:cartone=strong paper|First a full-size drawing for a painting.
inferno|19|A huge, uncontrolled fire, or hell.|it:inferno=hell|
tarantula|16|A large, hairy spider.|it:Taranto=a town in Italy>it:tarantola|
torso|18|The body without the head, arms and legs.|it:torso=stalk, stump|
trampoline|18|A sheet of strong fabric on springs, used for bouncing.|it:trampoli=stilts>it:trampolino|
tornado|16|A violent, spinning column of wind.|es:tronada=thunderstorm|
platinum|19|A precious silvery-white metal.|es:plata=silver>es:platina=little silver|
embargo|17|An official ban on trade or on publishing news.|es:embargar=to bar>es:embargo|
flotilla|18|A small fleet of ships or boats.|es:flota=fleet>es:flotilla=little fleet|
matador|17|The bullfighter whose task is to kill the bull.|es:matar=to kill>es:matador=killer|
mustang|19|A small wild horse of North America.|es:mestengo=stray animal|
renegade|16|Someone who deserts a group or cause.|es:renegado=one who denied his faith|
rodeo|19|A contest of cowboy skills such as riding and roping.|es:rodear=to go round>es:rodeo=round-up|
sherry|16|A strong wine from southern Spain.|es:Jerez=a town in Spain|
stampede|19|A sudden rush of frightened animals or people.|es:estampida=crash, uproar|
stevedore|18|Someone who loads and unloads ships.|es:estibador=packer of ships|
vigilante|19|Someone who punishes suspected criminals without legal authority.|es:vigilante=watchman|
bonanza|19|A sudden source of wealth or good luck.|es:bonanza=calm sea|
buckaroo|19|A cowboy.|la:vacca>es:vaquero=cowboy|
comrade|16|A friend or fellow member, especially in a struggle.|es:camarada=roommate>fr:camarade|
lasso|18|A rope with a loop, used to catch cattle and horses.|la:laqueus=noose>es:lazo|
patio|19|A paved area beside a house for sitting outside.|es:patio=courtyard|
canary|16|A small yellow songbird often kept as a pet.|la:canis>la:Canaria=island of dogs>es:canario|The bird is named after the islands, and the islands after dogs.
bodega|19|A wine shop or cellar, or a small corner grocery.|grc:apothḗkē>la:apotheca>es:bodega=wine cellar|
albino|18|A person or animal born with little or no colour in skin and hair.|la:albus>pt:albino|
caste|16|A social class that people are born into.|pt:casta=pure breed|
dodo|17|A large, flightless bird of Mauritius, now extinct.|pt:doudo=fool|Perhaps because it had never learned to fear people.
molasses|16|A thick, dark syrup left over from making sugar.|pt:melaço|
coconut|17|The large, hard-shelled fruit of a tropical palm.|pt:coco=grinning face|Look at the three dark spots on the shell.
palaver|18|A lot of unnecessary fuss, or long, idle talk.|grc:parabolḗ=comparison>la:parabola>pt:palavra=word|
parable|14|A short story that teaches a moral lesson.|grc:parabolḗ>la:parabola>fro:parabole|
buffalo|16|A large wild or farmed ox with curved horns.|grc:boúbalos=antelope>la:bubalus>pt:búfalo|

## arabic
coffee|16|A hot drink made from roasted, ground beans.|ar:qahwa>tr:kahve>nl:koffie|From Yemen to Istanbul to Amsterdam to London, changing a little at each port.
alcohol|15|The liquid in beer, wine and spirits that makes people drunk.|ar:al-kuḥl=powdered eye make-up>ml:alcohol=fine essence|It meant a fine powder, then a refined spirit.
algebra|16|Mathematics that uses letters to stand for numbers.|ar:al-jabr=mending of broken parts>ml:algebra|In Spain an algebrista could also be a bonesetter.
algorithm|17|A set of steps for solving a problem or doing a calculation.|ar:al-Khwārizmī=a mathematician>ml:algorismus|He worked in Baghdad in the 9th century.
zero|16|The number 0, or nothing at all.|ar:ṣifr=empty>ml:zephirum>it:zero|
cipher|14|A secret code, or an old word for zero.|ar:ṣifr>fro:cifre=zero|Zero and cipher are the same word, by two roads.
sofa|17|A long, soft seat for two or more people.|ar:ṣuffa=stone bench>tr:sofa|
cotton|14|A plant with soft white fibres, or the cloth made from them.|ar:quṭn>fro:coton|
magazine|16|A thin, illustrated publication that comes out regularly.|ar:makhāzin=storehouses>it:magazzino>fr:magasin|First a warehouse, then a store of ammunition, then a store of articles.
admiral|13|A naval officer of the highest rank.|ar:amīr=commander>fro:amirail|
assassin|16|Someone who murders an important person.|ar:ḥashīshī=hashish user>ml:assassinus|An insult used by enemies of a medieval sect. It is not evidence that they took the drug.
giraffe|16|A very tall African animal with a long neck.|ar:zarāfa>it:giraffa|
lemon|14|A sour yellow citrus fruit.|fa:līmū=citrus>ar:laymūn>fro:limon|
syrup|14|A thick, sweet liquid.|ar:shariba=to drink>ar:sharāb=a drink>ml:siropus|
sherbet|17|A fizzy, sweet powder, or a frozen fruit dessert.|ar:shariba>ar:sharba=a drink>tr:şerbet|
sorbet|16|A frozen dessert made from fruit juice, sugar and water.|ar:shariba>ar:sharba>tr:şerbet>it:sorbetto|
mattress|13|The thick, soft pad you sleep on.|ar:maṭraḥ=place where something is thrown>it:materasso>fro:materas|Cushions thrown on the floor.
tariff|16|A tax on imported goods, or a list of charges.|ar:taʿrīf=notification>it:tariffa|
safari|19|A trip to see wild animals, especially in Africa.|ar:safar=journey>sw:safari|
monsoon|16|A seasonal wind in southern Asia that brings heavy rain.|ar:mawsim=season>pt:monção|
ghoul|18|An evil spirit said to rob graves and eat the dead.|ar:ghūl=desert demon|
artichoke|16|A thistle-like plant whose flower head is eaten as a vegetable.|ar:al-kharshūf>es:alcarchofa>it:articiocco|
apricot|16|A small, soft, orange-yellow fruit with a stone.|la:praecox=early ripe>grc:praikókion>ar:al-barqūq>ca:abrecoc|Latin to Greek to Arabic to Catalan, and home again.
alcove|17|A small space set back into the wall of a room.|ar:al-qubba=the vault>es:alcoba|
elixir|14|A magical or medicinal liquid said to cure or give long life.|grc:xḗrion=drying powder>ar:al-iksīr>ml:elixir|
alchemy|14|The old attempt to turn ordinary metals into gold.|grc:khymeía=mixing metals>ar:al-kīmiyāʾ>ml:alchimia|
chemistry|17|The study of what substances are made of and how they react.|grc:khymeía>ar:al-kīmiyāʾ>ml:alchimia|Drop the al- and it becomes a science.
jar|16|A wide-mouthed container, usually of glass.|ar:jarra=clay pot>fr:jarre|
carat|15|A unit of weight for gems, equal to a fifth of a gram.|grc:kerátion=carob seed>ar:qīrāṭ>it:carato|Carob seeds were used as tiny weights.
checkmate|14|The winning move in chess, when the king cannot escape.|peo:xšāyaθiya=king>fa:shāh=king>fa:shāh māt=the king is helpless>ar:shāh māta>fro:eschec mat|
chess|13|A board game in which two players try to trap each other's king.|peo:xšāyaθiya>fa:shāh>fro:eschecs|
paradise|12|Heaven, or a perfectly beautiful place.|ave:pairidaēza=walled enclosure>grc:parádeisos=park>la:paradisus|A walled garden, before it was heaven.
bazaar|16|A market, especially in the Middle East or South Asia.|fa:bāzār=market|
caravan|16|A group travelling together across a desert, or a home on wheels.|fa:kārvān=group of travellers>fr:caravane|
van|19|A covered vehicle for carrying goods.|fa:kārvān>fr:caravane|Just the end of caravan.
kiosk|17|A small stall or booth that sells things or gives information.|fa:kūshk=pavilion>tr:köşk>it:chiosco>fr:kiosque|
shawl|17|A large piece of cloth worn around the shoulders.|fa:shāl>hi:śāl|
turban|16|A head covering made from a long, wrapped cloth.|fa:dulband>tr:tülbent=gauze, turban>fr:turbant|
tulip|16|A spring flower shaped like a cup.|fa:dulband>tr:tülbent>fr:tulipe|The flower looked like a turban.
yogurt|17|A thick, slightly sour food made from milk.|tr:yoğurt=thickened|
magic|14|The power to make impossible things seem to happen.|peo:maguš=priest>grc:mágos=Persian priest>la:magica|
azure|14|Bright blue, like a clear sky.|fa:lājward=a place where lapis was mined>ar:lāzaward>fro:azur|
peach|14|A soft, juicy fruit with fuzzy skin and a large stone.|grc:persikón=Persian fruit>la:persicum>fro:pesche|
tabby|17|A cat with striped or mottled fur.|ar:ʿattābī=striped silk>fr:tabis|A silk named for a district of Baghdad. Cats got the name later.
horde|16|A large, unruly crowd.|tr:ordu=camp>pl:horda|
almanac|14|A yearly book of dates, tides, weather and other facts.|ar:al-manākh>ml:almanach|
sequin|17|A small, shiny disc sewn onto clothes as decoration.|ar:sikka=die for coins>it:zecca=mint>it:zecchino=gold coin>fr:sequin|
saffron|13|A costly orange-yellow spice made from crocus flowers.|ar:zaʿfarān>ml:safranum>fro:safran|
sultan|16|A ruler of a Muslim country.|ar:sulṭān=ruler>fr:sultan|
alkali|14|A substance that neutralises acids.|ar:al-qaly=ashes of saltwort>ml:alkali|
aubergine|18|A large, shiny purple vegetable, also called eggplant or brinjal.|fa:bādingān>ar:al-bāḏinjān>ca:albergínia>fr:aubergine|
amber|14|Hard, yellow-brown fossil resin used in jewellery.|ar:ʿanbar=ambergris>ml:ambra>fro:ambre|
arsenal|16|A store of weapons.|ar:dār aṣ-ṣināʿa=house of making>it:arsenale=dockyard|
tamarind|16|A tropical tree whose pods hold a sour brown pulp.|ar:tamr hindī=Indian date>ml:tamarindus|
mohair|16|Silky cloth or yarn made from the hair of the Angora goat.|ar:mukhayyar=chosen>it:mocaiarro|
mummy|14|A dead body preserved by wrapping and embalming.|fa:mūm=wax>ar:mūmiyāʾ=embalmed body>ml:mumia>fro:mumie|
muslin|17|Thin, plain cotton cloth.|ar:al-Mawṣil=Mosul, in Iraq>it:mussolina>fr:mousseline|
nadir|14|The lowest point.|ar:naẓīr as-samt=opposite the zenith>ml:nadir|
zenith|14|The highest point.|ar:samt ar-raʾs=path over the head>ml:cenit>fro:cenith|
sash|16|A long strip of cloth worn around the waist or over a shoulder.|ar:shāsh=muslin cloth|
hazard|13|A danger or risk.|ar:az-zahr=the dice>es:azar>fro:hasard=game of dice|
henna|16|A reddish-brown dye used on hair and skin.|ar:ḥinnāʾ|
harem|17|The women's part of a traditional Muslim household.|ar:ḥarīm=forbidden place>tr:harem|
gazelle|16|A small, graceful antelope.|ar:ghazāl>fr:gazelle|
lute|14|A stringed instrument with a rounded back, played by plucking.|ar:al-ʿūd=the wood>fro:leut|
carafe|18|A glass bottle for serving wine or water.|ar:gharrāfa>es:garrafa>it:caraffa>fr:carafe|
hummus|20|A smooth dip of chickpeas, sesame paste and lemon.|ar:ḥummuṣ=chickpeas|
kebab|17|Pieces of meat or vegetables grilled on a skewer.|ar:kabāb=roast meat|
jasmine|16|A climbing plant with sweet-smelling white flowers.|fa:yāsaman>ar:yāsamīn>fr:jasmin|
spinach|14|A vegetable with dark green leaves.|fa:ispanākh>ar:isbānakh>fro:espinache|
rook|14|The chess piece shaped like a castle tower.|fa:rukh>ar:rukhkh>fro:roc|The chess piece. The bird is a different word.
taffeta|14|Crisp, shiny cloth used for dresses.|fa:tāfta=woven>it:taffetà>fro:taffetas|
sheikh|16|An Arab leader, or a respected Muslim elder or scholar.|ar:shaykh=old man|
fakir|17|A Muslim or Hindu holy man who lives on alms.|ar:faqīr=poor man|
kismet|19|Fate or destiny.|ar:qisma=share>tr:kısmet=fate|
minaret|17|The tall tower of a mosque.|ar:manāra=lighthouse>tr:minare>fr:minaret|
julep|14|A sweet drink, often of bourbon and mint.|fa:gulāb=rose water>ar:julāb>fro:julep|
macrame|19|The craft of knotting cord into decorative patterns.|ar:miqrama=embroidered cloth>tr:makrama>fr:macramé|
divan|16|A long, low seat or bed without a back.|fa:dīvān=council, register>tr:divan>fr:divan|From a book of accounts, to the officials, to their long seat.
pashmina|19|A shawl of very fine goat's wool.|fa:pashm=wool>fa:pashmīna=woollen|
baklava|17|A dessert of thin pastry, nuts and syrup or honey.|tr:baklava|
kaftan|16|A long, loose robe with wide sleeves.|fa:khaftān>tr:kaftan|

## india
yoga|19|A practice of postures, breathing and meditation from India.|ine:*yewg->sa:yoga=union, yoking|
chakra|19|One of the centres of energy in the body in Indian tradition.|ine:*kʷékʷlos>sa:cakra=wheel|
punch|17|A mixed drink of fruit juice, spices and often alcohol.|ine:*pénkʷe>sa:pañca=five>hi:pā̃c=five|The drink, probably for its five ingredients. The other punch is unrelated.
pyjamas|19|Loose trousers and a top worn in bed.|ine:*pṓds>fa:pāy=foot, leg>hi:pāy-jāma=leg garment|
sugar|13|A sweet substance made from cane or beet.|sa:śarkarā=grit, gravel>fa:shakar>ar:sukkar>fro:sucre|
candy|14|Sweets, or sugar boiled until it forms crystals.|sa:khaṇḍa=broken piece>fa:qand>ar:qandī>fro:sucre candi|
orange|14|A round, juicy citrus fruit, or its reddish-yellow colour.|sa:nāraṅga=orange tree>fa:nārang>ar:nāranj>fro:orenge|The fruit came first. Before it arrived, English called the colour yellow-red.
ginger|0|A hot, spicy root used in cooking.|sa:śṛṅgavera>grc:zingíberis>la:zingiber>ang:gingifer|The Sanskrit reshapes an older Dravidian word, related to Tamil iñci, ginger.
pepper|0|A hot-tasting spice ground from dried berries.|sa:pippalī=long pepper>grc:péperi>la:piper>ang:pipor|
crimson|15|A deep red colour.|sa:kṛmi=worm>ar:qirmiz=red dye insect>es:cremesín|
lilac|17|A shrub with sweet-smelling pale purple flowers.|sa:nīla=dark blue>fa:nīlak=bluish>ar:līlak>fr:lilac|
aniline|19|An oily chemical used to make dyes.|sa:nīla>ar:an-nīl=indigo>pt:anil=indigo>de:Anilin|
opal|16|A milky gemstone that flashes with many colours.|sa:upala=stone>grc:opállios>la:opalus|
shampoo|18|Liquid soap for washing hair.|hi:cāmpo=press! massage!|It was a head massage before it was a soap.
bungalow|17|A house with all its rooms on one floor.|hi:banglā=in the Bengal style|
jungle|18|A thick tropical forest.|sa:jaṅgala=dry land>hi:jaṅgal=wild land|
loot|18|Stolen goods, or to steal during a riot or war.|hi:lūṭ=plunder|
thug|19|A violent person or criminal.|hi:ṭhag=swindler|Where the Hindi word came from is uncertain.
juggernaut|17|A huge, powerful force that crushes whatever is in its way.|sa:Jagannātha=lord of the world>hi:Jagannāth|A god whose huge chariot is pulled through the streets of Puri.
avatar|18|A picture that stands for a user online, or a Hindu god in earthly form.|sa:avatāra=descent of a god|
karma|18|The belief that your actions shape what happens to you later.|sa:karman=action|
nirvana|19|In Buddhism, freedom from suffering and rebirth.|sa:nirvāṇa=blown out|As with a flame.
guru|17|A spiritual teacher, or a respected expert.|sa:guru=heavy, weighty|
bandana|18|A large, colourful scarf worn around the head or neck.|sa:bandhana=tying>hi:bāndhnū=tie-dye|
cot|17|A small bed, or a baby's bed with high sides.|hi:khāṭ=bedstead|
chutney|19|A spicy or tangy relish of fruit, herbs or vegetables.|hi:caṭnī=something licked|
dinghy|19|A small open boat.|hi:ḍīṅgī=small boat|
khaki|19|A dull yellowish-brown colour, or cloth used for uniforms.|fa:khāk=dust>hi:khākī=dusty|
catamaran|17|A boat with two hulls side by side.|ta:kaṭṭumaram=tied wood|
curry|16|A dish of meat or vegetables cooked in a spicy sauce.|ta:kaṟi=sauce for rice|
mango|16|A sweet tropical fruit with yellow-orange flesh.|ta:māṅkāy>ms:mangga>pt:manga|The stop in Malay is possible, not certain.
pariah|17|Someone rejected by others, an outcast.|ta:paṟaiyar=drummers|
mongoose|17|A small, quick animal known for killing snakes.|mr:muṅgūs|No relation to goose. More than one are mongooses.
Zen|18|A form of Buddhism centred on meditation.|sa:dhyāna=meditation>zh:chán>ja:zen|India to China to Japan, along with the practice itself.
cummerbund|17|A wide sash worn around the waist with a dinner jacket.|fa:kamarband=waist band>hi:kamarband|
dungarees|17|Trousers with a bib and shoulder straps.|hi:ḍuṅgrī=coarse cloth|
cushy|20|Easy and comfortable, especially of a job.|fa:khush=pleasant>hi:khuś|
chit|18|A short note, often showing money owed.|hi:ciṭṭhī=note|
chintz|17|Shiny printed cotton cloth, often with flowers.|hi:chī̃ṭ=spatter|
cheetah|18|A spotted wild cat, and the fastest animal on land.|sa:citraka=speckled>hi:cītā|
toddy|17|A hot drink of spirits, sugar and spices, or palm wine.|hi:tāṛī=palm sap|
pundit|17|An expert who gives opinions in the media.|sa:paṇḍita=learned>hi:paṇḍit|
mantra|18|A sacred word or phrase repeated in prayer or meditation.|sa:mantra=instrument of thought|
mandala|19|A circular design that stands for the universe.|sa:maṇḍala=circle|
rajah|16|An Indian king or prince.|ine:*h₃rḗǵs>sa:rājan=king>hi:rājā|
swastika|19|An ancient good-luck symbol, later used by the Nazis.|sa:svastika=sign of good fortune|A lucky charm for thousands of years before the Nazis took it.
sari|18|A long piece of cloth draped around the body, worn in South Asia.|sa:śāṭī=strip of cloth>hi:sāṛī|
Buddha|17|The title of Siddhartha Gautama, whose teaching began Buddhism.|sa:buddha=awakened|
rupee|17|The money used in India, Pakistan and some nearby countries.|sa:rūpya=stamped silver>hi:rupayā|
teak|17|A hard, long-lasting wood from a tall Asian tree.|ta:tēkku>pt:teca|
cheroot|17|A cigar with both ends cut open.|ta:curuṭṭu=roll|
mulligatawny|18|A spicy soup that began in South India.|ta:miḷaku-taṇṇīr=pepper water|
myna|18|An Asian bird of the starling family, sometimes able to mimic speech.|sa:madana>hi:mainā|
pukka|18|Genuine, proper or excellent.|sa:pakva=cooked, ripe>hi:pakkā=ripe, solid|
ghee|17|Clarified butter used in South Asian cooking.|sa:ghṛta=clarified butter>hi:ghī|
jodhpurs|19|Riding trousers that fit tightly below the knee.|hi:Jodhpur=a city in Rajasthan|
sitar|19|An Indian stringed instrument with a long neck.|fa:sitār=three strings>hi:sitār|
Blighty|20|An old, affectionate name for Britain.|ar:wilāya=province>hi:vilāyatī=foreign|Soldiers in India picked it up as a name for home.
seersucker|18|Light, crinkled cotton cloth, usually striped.|fa:shīr o shakar=milk and sugar>hi:sīrsakar|Smooth stripes and rough ones.
veranda|18|A roofed, open platform along the outside of a house.|hi:varaṇḍā|
bangle|18|A stiff bracelet.|hi:baṅglī=glass bracelet|
dharma|18|Duty or right conduct in Indian religions, or the Buddha's teaching.|sa:dharma=law, what is firm|
sutra|19|A short teaching or scripture in Hinduism or Buddhism.|sa:sūtra=thread|
ashram|20|A quiet place for religious life and study in India.|sa:āśrama=hermitage|
nabob|17|A Mughal governor, or a rich and important person.|ar:nuwwāb=deputies>hi:navāb=governor|
cashmere|17|Very soft wool from a type of goat.|hi:Kaśmīr=Kashmir|

## asia
tea|17|A drink made by steeping dried leaves in hot water.|zh:chá=tea>nan:tê>ms:teh>nl:thee|Countries supplied by sea from Fujian mostly say tea.
chai|20|Tea brewed with milk, sugar and often spices.|zh:chá>fa:chāy>hi:cāy=tea|Countries supplied overland mostly say chai.
ketchup|17|A thick, sweet and tangy tomato sauce.|nan:kê-tsiap=fish brine>ms:kecap=soy sauce|The route is probable, not proven. It had no tomatoes for its first hundred years or so in English.
tycoon|19|A very rich and powerful businessperson.|zh:dàjūn=great lord>ja:taikun|A title used for the shogun when writing to foreigners.
tsunami|19|A huge sea wave, usually caused by an undersea earthquake.|ja:tsunami=harbour wave|
emoji|20|A small picture used in messages to show a feeling or thing.|ja:emoji=picture character|Any likeness to emotion is a coincidence.
karaoke|20|Singing along to recorded music in front of others.|ja:karaoke=empty orchestra|
origami|20|The Japanese art of folding paper into shapes.|ja:origami=folded paper|
futon|19|A Japanese padded mattress that can be rolled or folded away.|ja:futon|
soy|17|A bean used to make sauce, milk and tofu.|zh:jiàngyóu=sauce oil>ja:shōyu>nl:soja|
honcho|20|The person in charge.|zh:bānzhǎng=squad leader>ja:hanchō|
tofu|18|A soft white food made from pressed soya milk.|zh:dòufu=fermented beans>ja:tōfu|
rickshaw|19|A light, two-wheeled carriage pulled by a person.|ja:jinrikisha=person-powered vehicle|
sushi|19|Japanese vinegared rice, often served with raw fish.|ja:sushi=sour|It names the vinegared rice, not the fish.
haiku|19|A Japanese poem of three lines and seventeen syllables.|ja:haiku=light verse|
ninja|20|A Japanese spy or fighter trained in stealth.|ja:ninja=one who endures|
kung fu|20|A Chinese martial art.|zh:gōngfu=skill gained by effort|
gung-ho|20|Extremely eager, especially to fight.|zh:gōnghé=work together|Cut down from the name of the Chinese Industrial Cooperatives, then taken up by US Marines in the Second World War.
wok|20|A deep, round-bottomed pan for stir-frying.|yue:wohk=pan|
ginkgo|18|A Chinese tree with fan-shaped leaves.|zh:yínxìng=silver apricot>ja:ginkyō|The odd -kg- spelling is thought to be an old copying slip.
lychee|16|A small, sweet white fruit in a rough red skin.|yue:laihjī|
feng shui|18|The Chinese art of arranging a space to bring good fortune.|zh:fēngshuǐ=wind and water|
kowtow|19|To behave too humbly towards someone powerful.|zh:kòutóu=to knock the head|
brainwash|20|To force someone to accept beliefs by constant pressure.|zh:xǐnǎo=to wash the brain|Translated piece by piece.
dim sum|20|Small Chinese dishes, such as dumplings, served with tea.|yue:dím sām=touch the heart|
ramen|20|Japanese noodles served in a hot broth.|zh:lāmiàn=pulled noodles>ja:rāmen|
bonsai|20|The art of growing tiny, shaped trees in pots.|zh:pénzāi=tray planting>ja:bonsai|
samurai|18|A warrior of old Japan.|ja:samurai=one who serves|
geisha|19|A Japanese woman trained to entertain with music, dance and talk.|ja:geisha=art person|
kimono|19|A long, wide-sleeved Japanese robe tied with a sash.|ja:kimono=thing to wear|
judo|19|A Japanese sport of throwing and holding an opponent.|ja:jūdō=gentle way|
karate|20|A martial art of punches, kicks and blocks.|ja:karate=empty hand|
sake|17|A Japanese alcoholic drink made from rice.|ja:sake|
sudoku|20|A number puzzle on a grid of nine by nine squares.|ja:sūdoku=single numbers|
manga|20|Japanese comic books.|ja:manga=whimsical pictures|
anime|20|Japanese animated films and shows.|ja:anime=short for animation|English animation went to Japan and came home shorter.
umami|20|The savoury taste found in foods such as mushrooms and soy sauce.|ja:umami=tastiness|
wasabi|20|A very hot green paste eaten with Japanese food.|ja:wasabi|
satsuma|19|A small, seedless citrus fruit that peels easily.|ja:Satsuma=a province of Japan|
shogun|17|A military ruler of old Japan.|zh:jiāngjūn=general>ja:shōgun|
hibachi|19|A small, portable charcoal grill.|ja:hibachi=fire bowl|
kamikaze|19|A Japanese pilot in the Second World War who crashed on purpose.|ja:kamikaze=divine wind|First the typhoon that wrecked a Mongol fleet.
sumo|19|Japanese wrestling between very heavy opponents.|ja:sumō=to wrestle|
sensei|19|A teacher, especially of martial arts.|zh:xiānshēng=born earlier>ja:sensei=teacher|
teriyaki|20|Meat or fish grilled in a sweet soy sauce.|ja:teriyaki=glossy grilled|
shiitake|19|A brown edible mushroom from East Asia.|ja:shiitake=chinquapin mushroom|
edamame|20|Young green soya beans, often served in the pod.|ja:edamame=beans on the branch|
bok choy|20|A Chinese cabbage with white stalks and dark green leaves.|yue:baahk choi=white vegetable|
chop suey|19|A Chinese-American dish of meat and vegetables in sauce.|yue:jaahp seui=mixed bits|
sampan|17|A small, flat-bottomed Chinese boat.|yue:sāam báan=three planks|
shih tzu|20|A small dog with long, silky hair.|zh:shīzi gǒu=lion dog|
ginseng|17|A plant whose root is used in traditional medicine.|zh:rénshēn=man root|
kumquat|17|A tiny orange-like fruit eaten with its skin.|yue:gām gwāt=golden orange|
oolong|19|A dark tea, partly fermented before drying.|zh:wūlóng=black dragon|
wonton|20|A small Chinese dumpling, often served in soup.|yue:wàhn tān=swallowed cloud|
gyoza|20|A Japanese dumpling, usually pan-fried.|zh:jiǎozi=dumpling>ja:gyōza|

## pacific
orangutan|17|A large ape with long red hair, from Borneo and Sumatra.|ms:orang hutan=person of the forest|
amok|17|In a wild, violent or uncontrolled way, as in "run amok".|ms:amuk=frenzied attack|
gong|16|A metal disc that rings when struck.|ms:gong|Named for the sound it makes.
bamboo|16|A tall, woody grass with hollow stems.|ms:bambu>pt:bambu>nl:bamboe|
compound|17|A group of buildings inside a fence or wall.|ms:kampung=enclosure, village|The walled kind, probably. The chemical kind is Latin.
cockatoo|17|A crested parrot found in Australia and nearby islands.|ms:kakatua>nl:kaketoe|
sarong|19|A long cloth wrapped around the waist or chest.|ms:sarung=sheath|
gecko|18|A small lizard that can climb smooth walls.|ms:gekoq|An imitation of its call.
rattan|17|A climbing palm whose stems are used for furniture.|ms:rotan|
paddy|17|A flooded field where rice is grown, or rice still in the husk.|ms:padi=rice in the husk|
boondocks|20|A remote, rural area.|tl:bundok=mountain|
taboo|18|Something people avoid doing or mentioning.|to:tapu=sacred, forbidden|Noted down by James Cook in Tonga.
tattoo|18|A permanent design made in the skin with ink.|ty:tatau=mark|The military drumbeat kind is Dutch.
ukulele|19|A small, four-stringed guitar linked with Hawaii.|haw:ʻukulele=jumping flea|
wiki|20|A website that its users can edit together.|haw:wikiwiki=quick|Named after the Wiki Wiki bus at Honolulu airport.
aloha|19|A Hawaiian greeting used for hello and goodbye.|haw:aloha=love, greeting|
hula|19|A Hawaiian dance with flowing arm and hip movements.|haw:hula=dance|
kiwi|19|A flightless bird of New Zealand.|mi:kiwi|The bird first, then the people, then the fruit.
kangaroo|18|A large Australian animal that hops and carries its young in a pouch.|aus:gangurru=a large grey kangaroo|From Guugu Yimithirr. It never meant "I don't know".
boomerang|19|A curved throwing stick, some kinds of which return.|aus:bumarang|Probably from a language of the Sydney area, though the early records are unclear.
koala|18|A grey, furry Australian animal that eats eucalyptus leaves.|aus:gula|
wombat|18|A sturdy, burrowing Australian animal.|aus:wambad|
dingo|18|A wild dog of Australia.|aus:dingu=tame dog|
budgerigar|19|A small, brightly coloured Australian parrot.|aus:gidjirrigaa|Probably from Gamilaraay.
cassowary|17|A large, flightless bird of New Guinea and Australia.|ms:kasuari|
caddy|18|A small container for tea.|ms:kati=a weight of about 600 grams|First a box that held one kati of tea.
durian|16|A large, spiky fruit with a very strong smell.|ms:duri=thorn>ms:durian|
pangolin|18|A scaly, ant-eating animal that rolls into a ball.|ms:pengguling=one that rolls up|
rambutan|18|A red, hairy fruit with sweet white flesh.|ms:rambut=hair>ms:rambutan|
mandarin|16|A senior official, especially in old China.|sa:mantrin=adviser>ms:menteri>pt:mandarim|
gingham|17|Checked cotton cloth.|ms:genggang=ajar, with gaps>nl:gingang|
sago|16|A starch from palm stems, used in puddings.|ms:sagu|
satay|20|Grilled meat on sticks, served with peanut sauce.|ms:sate|
cootie|20|A body louse, or a child's name for an imaginary germ.|ms:kutu=louse|
kookaburra|19|An Australian bird with a call like loud laughter.|aus:guuguubarra=sound of its laugh|
wallaby|18|An animal like a small kangaroo.|aus:wollabi|
billabong|19|An Australian pool left behind when a river changes course.|aus:bilabang|
haka|19|A Māori ceremonial dance with chanting and stamping.|mi:haka=dance|
mana|19|Spiritual power or authority in Polynesian cultures.|mi:mana=power, standing|
lei|19|A Hawaiian garland of flowers worn around the neck.|haw:lei=garland|
kava|18|A calming Pacific drink made from the root of a pepper plant.|to:kava=bitter|

## americas
chocolate|17|A sweet brown food made from roasted cacao beans.|nah:chocolātl=cacao drink>es:chocolate|
cocoa|18|A powder or hot drink made from roasted cacao beans.|nah:cacahuatl=cacao bean>es:cacao|
tomato|17|A soft, juicy red fruit used as a vegetable.|nah:tomatl=swelling fruit>es:tomate|
avocado|17|A green fruit with creamy flesh and a large stone.|nah:āhuacatl>es:aguacate|
guacamole|20|A dip of mashed avocado.|nah:āhuacatl>nah:āhuacamōlli=avocado sauce>es:guacamole|
chilli|17|A small, hot-tasting pepper.|nah:chīlli>es:chile|
coyote|18|A wild dog of North America, smaller than a wolf.|nah:coyōtl>es:coyote|
ocelot|18|A spotted wild cat of the Americas.|nah:ōcēlōtl=jaguar>fr:ocelot|
hurricane|16|A violent tropical storm with very strong winds.|tnq:hurakán=storm>es:huracán|
barbecue|17|A meal cooked outdoors over a fire or grill.|tnq:barbakoa=raised wooden frame>es:barbacoa|
hammock|16|A hanging bed of cloth or net.|tnq:hamaka>es:hamaca|
canoe|16|A narrow, light boat moved with paddles.|tnq:kanoa>es:canoa|
potato|16|A starchy vegetable that grows underground.|tnq:batata=sweet potato>es:patata|
tobacco|16|A plant whose dried leaves are smoked.|tnq:tabako>es:tabaco|
maize|16|A tall cereal plant with yellow grains, also called corn.|tnq:mahiz>es:maíz|
iguana|16|A large American lizard with a spiny crest.|tnq:iwana>es:iguana|
savanna|16|A grassy plain with few trees, in a hot region.|tnq:zabana=treeless plain>es:sabana|
llama|17|A woolly South American animal used to carry loads.|qu:llama>es:llama|
condor|17|A very large vulture of the Americas.|qu:kuntur>es:cóndor|
puma|18|A large, plain-coloured wild cat of the Americas.|qu:puma>es:puma|
quinoa|17|A South American seed cooked and eaten like a grain.|qu:kinwa>es:quinua|
jerky|19|Meat dried in long strips.|qu:ch'arki=dried meat>es:charqui|
jaguar|17|A large spotted cat of Central and South America.|tup:jaguara=beast of prey>pt:jaguar|
piranha|19|A South American river fish with very sharp teeth.|tup:piranha=tooth fish>pt:piranha|
toucan|16|A tropical American bird with a huge, bright beak.|tup:tukana>fr:toucan|
cashew|16|A curved, edible nut from a tropical tree.|tup:akaîu>pt:caju|
petunia|19|A garden plant with bright, funnel-shaped flowers.|tup:petyma=tobacco>fr:petun|Petunias are relatives of tobacco.
raccoon|17|A North American animal with a black mask and a ringed tail.|alg:aroughcun=one that scratches with its hands|From Powhatan, written down in early Virginia.
moose|17|The largest kind of deer, with broad, flat antlers.|alg:moos=one that strips off bark|
skunk|17|A black and white animal that sprays a foul smell.|alg:seganku=one that squirts|
opossum|17|An American animal that carries its young in a pouch.|alg:apasum=white animal|
squash|17|A vegetable of the pumpkin family.|alg:askutasquash=eaten green|The vegetable, from Narragansett.
moccasin|17|A soft leather shoe without a heel.|alg:makasin=shoe|
pecan|18|A smooth, sweet nut from the southern United States.|alg:pakan=nut you crack with a stone>fr:pacane|
toboggan|19|A long, light sledge for sliding down snow.|alg:topaghan=sledge>fr:tabaganne|
chipmunk|19|A small, striped squirrel of North America.|alg:ajidamoo=one that comes down trees headfirst|
kayak|18|A narrow, covered canoe with a double-ended paddle.|iu:qajaq|It reads the same in both directions.
igloo|19|A dome-shaped shelter built from blocks of snow.|iu:iglu=house|Any house, not only a snow one.
anorak|20|A waterproof jacket with a hood.|iu:annoraaq|
tamale|17|Seasoned meat in corn dough, steamed in a corn husk.|nah:tamalli>es:tamal|
axolotl|18|A Mexican salamander that keeps its feathery gills for life.|nah:āxōlōtl|
mesquite|18|A spiny desert tree whose wood is used for barbecues.|nah:mizquitl>es:mezquite|
mescal|18|A strong Mexican spirit made from agave.|nah:mexcalli=baked agave>es:mezcal|
cannibal|16|A person who eats human flesh.|tnq:kaniba=the Carib people>es:caníbal|
manatee|16|A large, slow, plant-eating sea mammal.|tnq:manatí=breast>es:manatí|
papaya|16|A tropical fruit with orange flesh and black seeds.|tnq:papaya>es:papaya|
guava|16|A tropical fruit with sweet pink or white flesh.|tnq:guayaba>es:guayaba|
guano|17|The droppings of seabirds or bats, used as fertiliser.|qu:wanu=dung>es:guano|
coca|16|A South American shrub whose leaves contain cocaine.|qu:kuka>es:coca|
cocaine|19|A powerful, addictive drug made from coca leaves.|qu:kuka>es:coca>de:Kokain|
pampas|18|The wide, grassy plains of South America.|qu:pampa=plain>es:pampa|
vicuña|17|A wild relative of the llama, prized for its fine wool.|qu:wik'uña>es:vicuña|
capybara|18|The world's largest rodent, from South America.|tup:kapi'iûara=grass eater|
tapioca|17|Starchy grains made from cassava, used in puddings.|tup:tapi'oka=juice squeezed out>pt:tapioca|
tapir|18|A pig-like animal with a short, flexible trunk.|tup:tapi'ira|
cougar|18|Another name for the puma.|tup:sûasûarana=like a deer>pt:suçuarana>fr:couguar|
caribou|17|The North American name for a reindeer.|alg:qalipu=snow shoveller>fr:caribou|
terrapin|17|A small turtle that lives in fresh or slightly salty water.|alg:torope=turtle|
totem|18|An animal or object that is the sacred emblem of a clan.|alg:odoodem=his clan|
powwow|17|A Native American gathering, or any meeting for discussion.|alg:powwow=healer, one who dreams|
wigwam|17|A domed Native American dwelling of poles and bark or hides.|alg:wigwam=dwelling|
tomahawk|17|A light Native American axe.|alg:tamahaac=cutting tool|
hickory|17|A North American tree with hard wood and edible nuts.|alg:pawcohiccora=milky drink made from the nuts|
persimmon|17|A sweet, orange fruit that looks like a tomato.|alg:pasimenan=dried fruit|
hominy|17|Dried maize kernels with the hulls removed.|alg:uskatahomen|
succotash|18|A dish of maize and beans cooked together.|alg:msickquatash=boiled corn|
papoose|17|An old word, now often offensive, for a Native American baby.|alg:papoos=child|

## africa
adobe|18|Sun-dried brick made of clay and straw.|egy:ḏbt=brick>ar:aṭ-ṭūb=the brick>es:adobe|It has meant a mud brick for more than 4,000 years.
ebony|14|Very hard, heavy black wood.|egy:hbny>grc:ébenos>la:ebenus|
ivory|13|The hard, creamy-white material of elephant tusks.|egy:ꜣbw=elephant, ivory>la:ebur>fro:ivurie|
oasis|17|A place in a desert with water and trees.|egy:wḥꜣt>grc:óasis>la:oasis|
pharaoh|0|A ruler of ancient Egypt.|egy:pr-ꜥꜣ=great house>he:parʿōh>grc:pharaṓ>la:pharao|The palace stood for the person in it, as when we say "the White House said".
gum|13|A sticky substance from trees, or a sweet for chewing.|egy:qmyt>grc:kómmi>la:gummi>fro:gome|The sticky sort. The gums in your mouth are Old English.
paper|14|Thin sheets made from wood pulp, used for writing or wrapping.|grc:pápyros=papyrus reed>la:papyrus>fro:papier|The Greek word may itself be Egyptian.
banana|16|A long, curved yellow fruit.|afr:banaana>pt:banana|Probably from Wolof or a neighbouring language.
yam|16|The starchy root of a tropical climbing plant.|afr:nyami=to eat>pt:inhame|From Wolof, Fula or a close relative.
okra|17|A plant with sticky green pods eaten as a vegetable.|afr:ọ́kụ̀rụ̀|From Igbo.
zombie|18|A dead body brought back to life in stories.|kg:nzumbi=spirit, fetish|Kikongo and Kimbundu both have close matches. It came by way of Haiti.
chimpanzee|18|A clever African ape closely related to humans.|kg:ci-mpenzi=ape>fr:chimpanzé|
tsetse|19|An African fly that spreads sleeping sickness.|kg:tsetse=fly|From Tswana.
impala|19|A graceful African antelope known for its long leaps.|kg:impala|From Zulu.
gnu|18|A large African antelope with a head like an ox.|khi:gnu>nl:gnoe|
aardvark|18|An African animal that digs for ants and termites.|nl:aarde=earth>af:aardvark=earth pig|
trek|19|A long, hard journey, often on foot.|nl:trekken=to pull>af:trek=ox-wagon journey|
gumbo|19|A thick soup from Louisiana, often made with okra.|kg:ki-ngombo=okra>fr:gombo|
voodoo|19|A religion with West African roots, practised in Haiti and Louisiana.|afr:vodũ=spirit>fr:voudou|
marimba|18|An instrument like a large wooden xylophone.|kg:marimba|
mamba|19|A fast and very venomous African snake.|kg:imamba|
apartheid|20|The former system of racial separation in South Africa.|af:apartheid=separateness|
meerkat|19|A small mongoose of southern Africa that stands upright on guard.|nl:meerkat=monkey>af:meerkat|
springbok|18|A small gazelle of southern Africa that leaps high in the air.|af:springbok=jumping buck|
veld|19|Open grassland in southern Africa.|nl:veld=field>af:veld|
rooibos|20|A reddish South African herbal tea.|af:rooibos=red bush|
commando|19|A soldier trained for sudden, daring raids.|pt:comando=command>af:kommando=raiding party|
ubuntu|20|A southern African idea of shared humanity and kindness.|kg:ubuntu=humanity|
Jenga|20|A game of pulling wooden blocks from a tower without toppling it.|sw:kujenga=to build|
macaque|17|A common monkey of Asia and North Africa.|kg:makaku=monkeys>pt:macaco>fr:macaque|
cola|18|A sweet, brown, fizzy drink.|afr:kola=the kola nut|
papyrus|14|A tall water reed, or the writing material made from it.|grc:pápyros>la:papyrus|
ammonia|18|A strong-smelling gas used in fertilisers and cleaners.|egy:jmn=the god Amun>grc:Ámmōn>la:sal ammoniacus=salt of Amun|The salt was collected near a temple of Amun in the Libyan desert.
ibis|14|A wading bird with a long, curved beak.|egy:hbj>grc:îbis>la:ibis|
nitrogen|18|The gas that makes up most of the air.|egy:nṯrj=natron>grc:nítron>fr:nitrogène|
okapi|20|An African relative of the giraffe with striped legs.|afr:o-kapi|

## levant
cane|14|The hollow stem of a tall grass, or a walking stick.|akk:qanû>grc:kánna>la:canna>fro:cane|
canal|15|A waterway dug for boats or for watering land.|akk:qanû>grc:kánna>la:canna>la:canalis=pipe, groove|
channel|13|A passage for water, or a television station.|akk:qanû>grc:kánna>la:canna>la:canalis>fro:chanel|
canon|0|A general rule, or the works accepted as the most important.|akk:qanû>grc:kánna>grc:kanṓn=measuring rod, rule>la:canon|A straight reed made a ruler. A ruler made a rule.
alphabet|16|The set of letters used to write a language.|sem:ʾālep=ox>grc:álpha=the letter A>grc:alphábētos>la:alphabetum|Turn a capital A upside down to see the ox's head and horns.
cider|13|A drink made from pressed apples.|he:šēkār=strong drink>grc:síkera>la:sicera>fro:cidre|The Hebrew word is a relative of Akkadian šikaru, beer.
sack|0|A large, strong bag.|he:śaq=sackcloth>grc:sákkos>la:saccus>ang:sacc|The Greeks took it from a Semitic language, most likely Phoenician. The Hebrew form is a close relative, and Akkadian had saqqu.
cumin|0|A spice made from the seeds of a plant in the parsley family.|akk:kamūnu>grc:kýminon>la:cuminum>ang:cymen|
sabbath|0|A weekly day of rest and worship.|he:šabbāt=rest>grc:sábbaton>la:sabbatum|
sabbatical|17|A period of leave from work for study or travel.|he:šabbāt>grc:sábbaton>grc:sabbatikós=of the sabbath|
amen|0|A word said at the end of a prayer, meaning "so be it".|he:ʾāmēn=truly>grc:amḗn>la:amen|
jubilee|14|A special anniversary, such as fifty years of a reign.|he:yōḇēl=ram's horn>grc:iōbēlaîos>la:jubilaeus>fro:jubile|A ram's horn trumpet announced the fiftieth year.
messiah|14|A promised saviour.|he:māšîaḥ=anointed>grc:messías|
hallelujah|16|A cry of praise to God.|he:hallelū-yāh=praise God|
camel|0|A desert animal with one or two humps.|he:gāmāl=camel>grc:kámēlos>la:camelus|The Greek came from a Semitic language, though perhaps not Hebrew itself.
cinnamon|14|A sweet spice made from the bark of a tree.|he:qinnāmôn>grc:kinnámōmon>la:cinnamomum>fro:cinamone|Greek writers credited the Phoenicians. The Hebrew word is a close relative.
sapphire|13|A precious stone, usually bright blue.|he:sappîr>grc:sáppheiros>la:sapphirus>fro:safir|
behemoth|14|Something enormous.|he:bəhēmôt=beasts|
leviathan|14|A sea monster in the Bible, or anything huge.|he:liwyāṯān=sea monster>la:leviathan|
shibboleth|14|A word or custom that shows who belongs to a group.|he:šibbōleṯ=ear of corn|In the Book of Judges, enemies were caught because they could not say it.
kosher|19|Prepared according to Jewish food laws, or genuine.|he:kāšēr=fit, proper>yi:kosher|
chutzpah|19|Shameless boldness.|he:ḥuṣpā=insolence>yi:khutspe|
abbot|0|The head of a monastery.|arc:ʾabbā=father>grc:abbâs>la:abbas>ang:abbod|
Satan|0|The Devil in Jewish, Christian and Muslim belief.|he:śāṭān=adversary>grc:Satanâs>la:Satan|
cherub|0|An angel, often shown as a chubby child with wings.|he:kərūḇ=winged being>grc:kheroúb>la:cherub|
rabbi|0|A Jewish religious teacher or leader.|he:rabbî=my master>grc:rhabbí>la:rabbi|
manna|0|The food God sent to the Israelites, or an unexpected gift.|he:mān>grc:mánna>la:manna|
jot|16|A tiny amount, or to write something down quickly.|sem:yōd=the letter yodh>grc:iôta=the letter I>la:iota|The smallest letter in the alphabet.
iota|17|The Greek letter I, or a very small amount.|sem:yōd>grc:iôta|
golem|19|A clay figure brought to life in Jewish legend.|he:gōlem=shapeless mass|
kibbutz|20|A communal farm or settlement in Israel.|he:qibbūṣ=gathering|
maven|20|An expert.|he:mēḇīn=one who understands>yi:meyvn|
sesame|15|A plant grown for its small, oily seeds.|akk:šamaššammu=oil plant>grc:sḗsamon>la:sesamum|
abacus|14|A frame with sliding beads used for counting.|he:ʾāḇāq=dust>grc:ábax=counting board>la:abacus|Sums were first done in sand spread on a board.
mammon|14|Wealth seen as a false god or bad influence.|arc:māmōnā=riches>grc:mamōnâs>la:mammona|
seraph|0|An angel of the highest rank.|he:śərāp̄īm=burning ones>grc:serapheím>la:seraphim|
delta|14|The Greek letter D, or the fan of land at a river's mouth.|sem:dālet=door>grc:délta=the letter D|River deltas are named for the triangular letter.
crocus|14|A small purple, yellow or white flower of early spring.|grc:krókos=saffron>la:crocus|
myrrh|0|A sweet-smelling tree resin used in perfume and incense.|akk:murru=bitter>grc:mýrrha>la:myrrha>ang:myrra|

## dutch
kindergarten|19|A school or class for very young children.|de:Kindergarten=children's garden|
hamster|17|A small, furry rodent with large cheek pouches.|goh:hamastro>de:Hamster|
noodle|18|A long, thin strip of pasta or dough.|de:Nudel|
poodle|18|A dog with thick, curly hair.|de:Pudelhund=puddle dog|Poodles were bred to fetch from water.
dollar|16|The money used in the United States and several other countries.|de:Joachimsthaler=coin from Joachim's valley>nl:daler|
cobalt|17|A hard, silvery metal used to make a deep blue colour.|de:Kobold=goblin>de:Kobalt|Miners blamed goblins for ore that made them ill.
nickel|18|A silvery-white metal, or a US five-cent coin.|de:Kupfernickel=copper demon>sv:nickel|It looked like copper ore, but no copper came out.
quartz|18|A hard, common mineral found as crystals.|de:Quarz|
poltergeist|19|A noisy ghost that throws things about.|de:Poltergeist=noisy ghost|
rucksack|19|A bag carried on the back.|de:Rucksack=back sack|
wanderlust|20|A strong wish to travel.|de:Wanderlust=desire to hike|
glitch|20|A small, sudden fault.|yi:glitsh=a slip|
bagel|20|A chewy, ring-shaped bread roll.|yi:beygl=ring|
klutz|20|A clumsy person.|yi:klots=wooden block|
cookie|18|A sweet biscuit.|nl:koek=cake>nl:koekje=little cake|
boss|17|The person in charge at work.|nl:baas=master|
yacht|16|A sailing boat or large motor boat used for pleasure.|nl:jacht=hunt>nl:jachtschip=chasing ship|
landscape|16|A wide view of the countryside, or a picture of one.|nl:landschap=region|Dutch painters made it a kind of picture.
easel|16|A stand that holds a painting or blackboard.|nl:ezel=donkey|It carries the load.
coleslaw|18|A salad of shredded raw cabbage in dressing.|nl:koolsla=cabbage salad|
frolic|16|To play about happily.|nl:vrolijk=cheerful|
Santa Claus|18|The jolly, bearded man said to bring presents at Christmas.|nl:Sinterklaas=Saint Nicholas|
walrus|17|A large Arctic sea animal with two long tusks.|nl:walrus=whale horse|
gin|18|A clear spirit flavoured with juniper berries.|la:juniperus=juniper>nl:jenever=juniper>nl:genever|
brandy|17|A strong spirit made from wine.|nl:brandewijn=burnt wine|
iceberg|18|A huge piece of ice floating in the sea.|nl:ijsberg=ice mountain|
poppycock|19|Nonsense.|nl:pappekak=soft dung|
skipper|14|The captain of a ship, boat or team.|nl:schip=ship>nl:schipper|
wildebeest|19|A large African antelope, also called a gnu.|nl:wild beest=wild beast>af:wildebees|
spook|19|A ghost, or an informal word for a spy.|nl:spook=ghost|
stoop|18|A small set of steps or porch at a front door.|nl:stoep=front step|
sleigh|17|A large sledge pulled by horses or reindeer.|nl:slee|
snoop|19|To look around secretly for private information.|nl:snoepen=to eat sweets on the sly|
waffle|18|A crisp batter cake with a pattern of squares.|nl:wafel|
boulevard|18|A wide city street, often lined with trees.|nl:bolwerk=bulwark>fr:boulevard|Paris laid promenades on top of its old city walls.
cruise|17|A holiday on a ship that visits several places.|nl:kruisen=to cross|
decoy|17|Something used to lure a person or animal into a trap.|nl:kooi=cage|
deck|15|A floor of a ship.|nl:dek=covering|
dope|19|An illegal drug, or a stupid person.|nl:doop=dipping sauce|
etch|17|To cut a design into metal or glass, often with acid.|goh:azzon=to make eat>de:ätzen>nl:etsen|Acid eats into the metal.
filibuster|16|A very long speech made to delay a vote.|nl:vrijbuiter=pirate>es:filibustero|A senator holding the floor was said to be pirating the debate.
furlough|17|Leave from duty or work.|nl:verlof=leave|
maelstrom|17|A powerful whirlpool, or a state of violent confusion.|nl:maalstroom=grinding stream|
manikin|16|A small model of the human body, or a very small man.|nl:manneken=little man|
mannequin|18|A life-sized figure used to display clothes.|nl:manneken>fr:mannequin|
quack|17|Someone who falsely claims to have medical skill.|nl:kwakzalver=hawker of salves|
skate|17|A boot with a blade or wheels for gliding over ice or ground.|nl:schaats|
slim|17|Attractively thin.|nl:slim=crooked, bad|
sloop|17|A sailing boat with one mast.|nl:sloep|
trigger|17|The small lever that fires a gun.|nl:trekken>nl:trekker=puller|
wagon|16|A strong four-wheeled vehicle for heavy loads.|nl:wagen|
snorkel|20|A tube for breathing with your face under water.|de:Schnorchel=snout|
abseil|20|To slide down a cliff or wall on a rope.|de:abseilen=to rope down|
blitz|20|A sudden, intense attack or effort.|de:Blitz=lightning|
delicatessen|19|A shop that sells cooked meats, cheeses and fine foods.|de:Delikatessen=fine foods|
doppelgänger|19|Someone who looks exactly like another person.|de:Doppelgänger=double-goer|
dachshund|19|A dog with a long body and very short legs.|de:Dachshund=badger dog|
frankfurter|19|A long, smoked sausage, often eaten in a roll.|de:Frankfurt=a German city|
hamburger|19|A flat cake of minced beef served in a bun.|de:Hamburg=a German city|There was never any ham in it.
kitsch|20|Art or objects that are showy, sentimental and in poor taste.|de:Kitsch=trash|
lager|19|A light, pale beer.|de:Lager=storehouse|
muesli|20|A breakfast mix of oats, nuts and dried fruit.|de:Müesli=little mush|
pretzel|19|A salty baked snack twisted into a knot.|la:bracchium=arm>goh:brezitella>de:Brezel|Its shape is a pair of folded arms.
pumpernickel|18|Dark, heavy rye bread.|de:Pumpernickel=farting goblin|Probably an insult before it was a bread.
schadenfreude|19|Pleasure at someone else's misfortune.|de:Schadenfreude=harm joy|
schnitzel|19|A thin slice of meat coated in breadcrumbs and fried.|de:Schnitzel=little slice|
schnapps|19|A strong, clear spirit.|de:Schnaps=gulp|
spiel|19|A long, practised speech meant to persuade.|de:Spiel=game, play|
strudel|19|Fruit, usually apple, baked in thin rolled pastry.|de:Strudel=whirlpool|Cut one open and look at the swirl.
waltz|18|A graceful ballroom dance with three beats to the bar.|de:walzen=to roll>de:Walzer|
yodel|19|To sing with quick changes between a normal and a very high voice.|de:jodeln=to call yo|
zeitgeist|19|The mood and ideas of a particular time.|de:Zeitgeist=spirit of the age|
zinc|17|A bluish-white metal used to protect iron from rust.|de:Zinke=prong>de:Zink|
rottweiler|20|A large, powerful black and tan dog.|de:Rottweil=a German town>de:Rottweiler|
plunder|17|To steal goods by force, especially in war.|de:plündern=to rob of household goods|
hinterland|19|The land away from the coast or beyond a city.|de:Hinterland=land behind|
schmooze|19|To chat in a friendly way, often to gain something.|yi:shmuesn=to chat|
schlep|20|To carry something heavy, or make a tiring trip.|yi:shlepn=to drag|
schmaltz|20|Too much sentimentality, especially in music or stories.|yi:shmalts=melted fat|
nosh|20|Food, or to eat a snack.|yi:nashn=to nibble|
kvetch|20|To complain constantly.|yi:kvetshn=to squeeze|
lox|20|Salmon cured in salt, often eaten with bagels.|yi:laks=salmon|

## celtic
whiskey|18|A strong spirit made from grain.|ine:*wódr̥>ga:uisce=water>ga:uisce beatha=water of life|
clan|15|A group of related families, especially in Scotland.|la:planta>ga:cland=offspring>gd:clann=children|A Latin plant took root in Gaelic, and grew a family.
car|14|A road vehicle with an engine and seats for a few people.|cel:*karros>la:carrus>fro:carre=wheeled vehicle|
carry|14|To hold something and take it somewhere.|cel:*karros>la:carrus>fro:carier=to move by cart|
career|16|The work someone does over their life.|cel:*karros>la:carrus>fr:carrière=racecourse|
chariot|14|A two-wheeled, horse-drawn vehicle used in ancient times.|cel:*karros>la:carrus>fro:chariot|
charge|13|To ask a price, to rush forward, or to load with electricity.|cel:*karros>la:carrus>la:carricare=to load a wagon>fro:chargier|
slogan|16|A short, memorable phrase used in advertising or politics.|gd:sluagh-ghairm=battle cry|
galore|17|In great numbers, as in "bargains galore".|ga:go leór=enough, plenty|
smithereens|19|Tiny broken pieces.|ga:smidiríní=little bits|Probably Irish, although the Irish word is recorded later than the English one.
bog|14|Wet, spongy ground.|ga:bog=soft|
trousers|17|Clothing that covers each leg from the waist down.|ga:triubhas=close-fitting shorts|Its earlier history is uncertain, and may lead back to Old French.
loch|14|A Scottish lake or narrow inlet of the sea.|gd:loch=lake|
glen|15|A narrow valley, especially in Scotland or Ireland.|gd:gleann=valley|
cairn|16|A pile of stones that marks a path or grave.|gd:càrn=heap of stones|
banshee|18|A wailing spirit in Irish legend who warns of a death.|ga:bean sídhe=woman of the fairy mound|
bard|15|A poet, especially one who sang of heroes.|gd:bàrd=poet|
leprechaun|17|A small, mischievous fairy in Irish folklore.|ga:leipreachán=small body|
penguin|16|A black and white seabird that swims but cannot fly.|cy:pen gwyn=white head|A likely guess, not a certainty. Penguins have black heads, but the name seems to have belonged first to the great auk.
corgi|20|A small dog with short legs and a fox-like head.|cy:corgi=dwarf dog|
flannel|14|Soft, warm cloth, or a small cloth for washing.|cy:gwlân=wool|
shamrock|16|A small, three-leaved plant that is an emblem of Ireland.|ga:seamróg=little clover|
brogue|16|A strong leather shoe with a pattern of holes, or an Irish accent.|ga:bróg=shoe|
ptarmigan|16|A grouse of cold northern lands that turns white in winter.|gd:tàrmachan|The silent p was added to make it look Greek.
sporran|18|A pouch worn on the front of a kilt.|gd:sporan=purse|
ceilidh|19|A Scottish or Irish party with folk music and dancing.|gd:cèilidh=visit|
claymore|18|A large, two-edged Scottish sword.|gd:claidheamh mòr=great sword|
capercaillie|16|A very large woodland grouse.|gd:capall-coille=horse of the woods|
Tory|17|A member or supporter of the Conservative Party.|ga:tóraí=pursuer, outlaw|An insult that a political party decided to keep.
slob|18|A lazy, untidy person.|ga:slaba=mud|
cwm|19|A bowl-shaped hollow on a mountainside.|cy:cwm=valley|
eisteddfod|19|A Welsh festival of music, poetry and performance.|cy:eisteddfod=session|
coracle|16|A small, round boat covered with waterproof material.|cy:corwgl|
gull|15|A grey and white seabird with a loud cry.|cy:gŵylan|
colleen|19|An Irish girl.|ga:cailín=girl|
poteen|19|Irish whiskey made illegally at home.|ga:poitín=little pot|
iron|0|A strong, heavy metal used to make steel.|cel:*īsarnom=iron>gem:*īsarną>ang:isern|The Celts taught their neighbours to work it.
ambassador|14|A senior official who represents a country abroad.|cel:*ambaxtos=servant>la:ambactus>it:ambasciatore>fro:ambassadeur|
druid|16|A priest of the ancient Celts.|cel:*druwits=druid>la:druidae>fr:druide|
vassal|14|Someone who held land in return for loyalty to a lord.|cel:*wastos=servant>ml:vassallus>fro:vassal|

## east
vodka|19|A strong, clear spirit made from grain or potatoes.|ine:*wódr̥>ru:voda=water>ru:vodka=little water|Whiskey, vodka and water are one word.
tsar|16|An emperor of Russia before 1917.|la:Caesar=family name of Julius Caesar>ru:tsar'|
kaiser|19|An emperor of Germany or Austria.|la:Caesar>de:Kaiser|
robot|20|A machine that can do tasks by itself.|cs:robota=forced labour|From Karel Čapek's play R.U.R. His brother Josef suggested the word.
pistol|16|A small gun held in one hand.|cs:píšťala=pipe>de:Pistole>fr:pistole|The Czech pipe is the leading theory, not a settled one.
howitzer|17|A short cannon that fires shells high into the air.|cs:houfnice=catapult>de:Haubitze>nl:houwitser|
vampire|18|A corpse in stories that rises at night to drink blood.|sh:vampir>de:Vampir>fr:vampire|
cravat|17|A wide strip of cloth worn around the neck by men.|sh:Hrvat=a Croat>fr:cravate|Croatian soldiers wore scarves, and Paris copied them.
coach|16|A bus or large carriage, or someone who trains others.|hu:kocsi=from the village of Kocs>de:Kutsche>fr:coche|A tutor "carries" a student through an exam, hence the sports kind.
hussar|16|A soldier of a light cavalry regiment.|hu:huszár=light horseman|
goulash|19|A Hungarian stew of meat and paprika.|hu:gulyás=herdsman|
paprika|19|A red spice made from dried sweet peppers.|sh:papar=pepper>hu:paprika|
mammoth|17|A large, hairy, extinct elephant, or anything huge.|ru:mamont|
sputnik|20|One of the first artificial satellites, launched by the Soviet Union.|ru:sputnik=travelling companion|
steppe|17|A vast, treeless, grassy plain.|ru:step'|
sable|13|A small northern animal prized for its dark fur.|ru:sobol'>fro:sable|
babushka|19|An old Russian woman, or a headscarf tied under the chin.|ru:babushka=grandmother|
polka|19|A lively dance for couples.|cs:polka|
slave|13|A person who is owned by another and forced to work.|ml:Sclavus=a Slav>fro:esclave|So many Slavic people were enslaved in the early Middle Ages that their name became the word.
sauna|19|A very hot, steamy room for sweating and relaxing.|fi:sauna|
parka|18|A warm, hooded jacket, often lined with fur.|nen:parka=skin coat>ru:parka|
balalaika|18|A Russian stringed instrument with a triangular body.|ru:balalajka|
cosmonaut|20|A Russian or Soviet astronaut.|grc:kósmos>ru:kosmonavt=universe sailor|
glasnost|20|The Soviet policy of greater openness in the 1980s.|ru:glasnost'=openness|
gulag|20|The system of Soviet forced labour camps, or one of the camps.|ru:GULAG=initials of the camp administration|
perestroika|20|The Soviet programme of economic and political reform in the 1980s.|ru:perestrojka=rebuilding|
pogrom|19|An organised massacre of an ethnic group, especially of Jews.|ru:pogrom=devastation|
samovar|19|A Russian metal urn for heating water for tea.|ru:samovar=self-boiler|
troika|19|A group of three people in power, or a sleigh with three horses.|ine:*tréyes>ru:trojka=set of three|
tundra|19|A flat, treeless Arctic region with frozen soil beneath.|ru:tundra|
taiga|19|The swampy, evergreen forest of the far north.|ru:tajga|
beluga|16|A small white whale, or a large sturgeon prized for its caviar.|ru:belyj=white>ru:beluga|
blintz|20|A thin, rolled pancake with a filling, often of cheese.|ru:blinec=little pancake>yi:blintse|
pierogi|19|Polish dumplings with a savoury or sweet filling.|pl:pierogi=stuffed pastries|
sabre|17|A heavy cavalry sword with a curved blade.|hu:szablya>de:Säbel>fr:sabre|
Bolshevik|20|A member of the party that seized power in Russia in 1917.|ru:bol'ševik=one of the majority|
apparatchik|20|A loyal official in a political party, first the Soviet one.|ru:apparatčik=man of the machine|
cossack|16|A member of a people of Ukraine and southern Russia known as horsemen.|tr:kazak=wanderer>ru:kazak|
pilsner|19|A pale lager with a strong flavour of hops.|cs:Plzeň=a Czech city>de:Pilsner|
borscht|19|An eastern European beetroot soup.|ru:boršč=hogweed soup>yi:borsht|
shaman|17|Someone believed to heal and to speak with spirits.|ru:šaman>de:Schamane|

## coined
sandwich|18|Two slices of bread with a filling between them.|en:Earl of Sandwich=John Montagu, 1718 to 1792|He is said to have wanted a meal that he could eat with one hand.
serendipity|18|The happy chance of finding good things by accident.|en:Serendip=old name for Sri Lanka|Horace Walpole coined it in 1754, after a tale of three lucky princes.
boycott|19|To refuse to buy or take part in something as a protest.|en:Captain Boycott=a land agent in Ireland|His neighbours refused to deal with him in 1880.
cardigan|19|A knitted jacket that fastens down the front.|en:Earl of Cardigan=James Brudenell|
quark|20|One of the tiny particles that make up protons and neutrons.|en:Three quarks for Muster Mark=a line in Finnegans Wake|Murray Gell-Mann had the sound first, then found the spelling in Joyce.
chortle|19|To laugh in a gleeful, chuckling way.|en:chuckle + snort=Lewis Carroll's blend|
gas|17|A substance like air that spreads to fill any space.|grc:kháos=void>nl:gas|The chemist Jan Baptist van Helmont wrote down chaos as a Dutch speaker heard it.
jeans|19|Hard-wearing cotton trousers, usually blue.|en:Gene fustian=cloth from Genoa|
bikini|20|A two-piece swimsuit for women.|en:Bikini Atoll=nuclear test site|The swimsuit appeared days after the first test there in 1946.
nicotine|19|The addictive substance in tobacco.|fr:Jean Nicot=ambassador who sent tobacco to Paris>fr:nicotine|
dunce|16|Someone who is slow to learn.|en:Duns Scotus=a brilliant philosopher|His rivals mocked his followers, and the insult stuck to the wrong man.
maverick|19|An independent person who does not follow the group.|en:Samuel Maverick=a Texan who left his cattle unbranded|
mesmerise|19|To hold someone's attention completely.|de:Franz Mesmer=a physician|
saxophone|19|A curved brass instrument played with a reed.|fr:Adolphe Sax=an instrument maker|
scuba|20|Equipment that lets divers breathe under water.|en:S.C.U.B.A.=self-contained underwater breathing apparatus|
laser|20|A device that makes a narrow, powerful beam of light.|en:L.A.S.E.R.=light amplification by stimulated emission of radiation|
radar|20|A system that finds distant objects using radio waves.|en:R.A.D.A.R.=radio detection and ranging|
meme|20|A joke, image or idea that spreads quickly online.|grc:mímēma=something imitated|Richard Dawkins trimmed it to rhyme with gene, in 1976.
tuxedo|19|A man's formal black jacket or suit for evening wear.|alg:Tuxedo=a place name in New York|
pixel|20|One of the tiny dots that make up a picture on a screen.|en:pix + element=picture element|
smog|20|Dirty air caused by pollution.|en:smoke + fog=a blend|
brunch|19|A late-morning meal that replaces breakfast and lunch.|en:breakfast + lunch=a blend|
blurb|20|A short description that promotes a book or product.|en:Miss Belinda Blurb=an invented woman|Gelett Burgess put her on a joke book jacket in 1907.
nerd|20|Someone very keen on a subject, often seen as socially awkward.|en:nerd=a creature in Dr. Seuss, 1950|The creature is the first in print. Whether it is the source is unproven.
volt|19|The unit for measuring electrical force.|it:Alessandro Volta=inventor of the battery|
watt|19|The unit for measuring power.|en:James Watt=a steam engineer|
ampere|19|The unit for measuring electric current.|fr:André-Marie Ampère=a physicist|
hertz|20|The unit of frequency, equal to one cycle per second.|de:Heinrich Hertz=first to detect radio waves|
galvanise|19|To shock someone into action, or to coat iron with zinc.|it:Luigi Galvani=he made frogs' legs twitch>fr:galvaniser|
pasteurise|19|To heat milk or other food to kill germs.|fr:Louis Pasteur=a chemist|
guillotine|18|A machine with a falling blade, once used to behead people.|fr:Joseph-Ignace Guillotin=a doctor>fr:guillotine|He proposed it as a kinder way to die. He did not invent it.
leotard|19|A close-fitting, one-piece garment for dancers and gymnasts.|fr:Jules Léotard=a trapeze artist|
sideburns|19|Strips of hair down the sides of a man's face.|en:Ambrose Burnside=a general with bold whiskers|
shrapnel|19|Flying metal pieces from an exploding shell or bomb.|en:Henry Shrapnel=a British officer|
wellington|19|A knee-high waterproof rubber boot.|en:Duke of Wellington=Arthur Wellesley|
bloomers|19|Loose, baggy knee-length trousers or underwear for women.|en:Amelia Bloomer=a campaigner for women's rights|
diesel|19|A heavy oil used as fuel, or an engine that burns it.|de:Rudolf Diesel=an engineer|
praline|18|A sweet made of nuts and boiled sugar.|fr:Marshal du Plessis-Praslin=his cook made it>fr:praline|
dahlia|19|A garden plant with large, brightly coloured flowers.|sv:Anders Dahl=a botanist|
magnolia|18|A tree or shrub with large, waxy white or pink flowers.|fr:Pierre Magnol=a botanist|
begonia|18|A garden or house plant with bright, waxy flowers.|fr:Michel Bégon=a governor who loved plants|
fuchsia|18|A shrub with drooping flowers, or a vivid purplish pink.|de:Leonhart Fuchs=a botanist|
biro|20|A ballpoint pen.|hu:László Bíró=inventor of the ballpoint pen|
stetson|19|A tall, wide-brimmed cowboy hat.|en:John B. Stetson=a hat maker|
teddy bear|20|A soft toy bear.|en:Theodore Roosevelt=he refused to shoot a captured bear|
jacuzzi|20|A bath or pool with jets of bubbling water.|en:Jacuzzi=a family of Italian-American engineers|
zeppelin|20|A large, rigid, cigar-shaped airship.|de:Ferdinand von Zeppelin=an airship builder|
gerrymander|19|To redraw voting districts to favour one party.|en:Gerry + salamander=a voting district drawn in the shape of one|
pandemonium|17|Wild, noisy confusion.|en:Pandæmonium=the capital of Hell in Paradise Lost|
yahoo|18|A rude, loud or violent person.|en:Yahoo=a brute in Gulliver's Travels|
googol|20|The number 1 followed by a hundred zeros.|en:googol=made up by a nine-year-old boy|
motel|20|A roadside hotel for motorists.|en:motor + hotel=a blend|
podcast|21|A series of spoken recordings to stream or download.|en:iPod + broadcast=a blend|
blog|20|A website where someone regularly posts their writing.|en:web + log=a blend|
cyborg|20|A being that is part human and part machine.|en:cybernetic + organism=a blend|
spam|20|Unwanted messages sent to many people, or a tinned meat.|en:Spam=tinned meat, then a Monty Python sketch|
sonar|20|A system that finds underwater objects using sound.|en:S.O.N.A.R.=sound navigation and ranging|
snafu|20|A confused or badly bungled situation.|en:S.N.A.F.U.=situation normal, all fouled up|
chauvinism|19|An unreasonable belief that your own country, group or sex is best.|fr:Nicolas Chauvin=a soldier who adored Napoleon>fr:chauvinisme|He may never have existed.
quisling|20|A traitor who helps an enemy occupying their country.|no:Vidkun Quisling=a Norwegian who ruled for the Nazis|
pavlova|20|A meringue dessert topped with cream and fruit.|ru:Anna Pavlova=a ballerina|
balaclava|19|A close-fitting knitted hood that leaves only the face showing.|ru:Balaklava=a town in Crimea|
bedlam|15|A scene of noisy uproar.|en:Bethlem=a London hospital for the insane|
spa|17|A place with mineral springs or health and beauty treatments.|fr:Spa=a Belgian town with mineral springs|
magenta|19|A bright purplish-red colour.|it:Magenta=a battle fought in 1859|
limousine|20|A large, luxurious car, usually driven by a chauffeur.|fr:Limousin=a region of France>fr:limousine|
tangerine|18|A small, sweet, loose-skinned kind of orange.|en:Tangier=a port in Morocco|
badminton|19|A game in which players hit a shuttlecock over a net.|en:Badminton House=an English country house|
currant|14|A small dried grape used in baking.|fro:raisins de Corinthe=grapes of Corinth|
champagne|17|A sparkling white wine from north-east France.|fr:Champagne=a region of France|
duffel|17|A coarse woollen cloth, or a coat or bag of that name.|nl:Duffel=a Belgian town|
`;
