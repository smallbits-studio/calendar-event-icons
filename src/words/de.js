/* German words. One line per icon; "word" = whole word, "word*" = beginning, "*word" = end, "*word*" = anywhere.
   strong beats normal beats weak; inside a level the longest word wins. */
export default {
  strong: `
lotus: buddhas geburtstag
cake: geburtstag*, *geburtstag, geb, gebfeier*, gebparty*, geb party, 20ger, 20ga, 30ger, 30ga, 40ger, 40ga, 50ger, 50ga, 60ger, 60ga, 70ger, 70ga, 80ger, 80ga, 90ger, 90ga, 18er, 20er, 30er, 40er, 50er, 60er, 70er, 80er, 90er, 100er, 18ter, 30ter, 40ter, 50ter, 60ter
candle: beerdigung*, begräbnis*, todestag*, trauerfeier*, verabschiedung, bestattung*, urnenbeisetzung, allerheiligen, allerseelen, gedenk*
ring: hochzeit, hochzeitsfeier, polterabend, verlobung*, trauung, standesamt*, heirat*, eheringe
anniversary: hochzeitstag*, jahrestag*, silberhochzeit, goldene hochzeit, jubiläum*, *jubiläum, silberne hochzeit
baby: geburt, geburtstermin, entbindung*, babyshower, baby party, babyparty
baptism: taufe, tauffeier, taufgespräch, kindstaufe
church: kommunion*, erstkommunion*, firmung*, konfirmation*
`,
  normal: `
bin: müll, müllabfuhr, mülltonne*, abfuhr, sperrmüll, sperrgut, altstoffsammelstelle
bin-paper: altpapier*, papiertonne*, papiermüll, papierabfuhr, papier, blaue tonne, karton
bin-plastic: kunststoff*, gelber sack, gelbe säcke, gelbe tonne, plastikmüll, plastik, verpackungen, leichtverpackungen
bin-organic: biotonne*, biomüll, bioabfall, bio, kompost*, grüne tonne, braune tonne, grünschnitt, gartenabfall
bin-waste: restmüll*, restabfall, hausmüll, schwarze tonne, graue tonne
bin-glass: altglas*, glascontainer, glasmüll, glastonne
recycling: recycling*, recyclinghof, wertstoffhof, altstoffe, wertstoffe
health: krankenstand, krank, krankmeldung, kur, reha, rehaklinik, gesundheitscheck
hospital: krankenhaus*, spital, spitalstermin, klinik*, operation, op, op termin, ambulanz, notaufnahme, *klinik
doctor: arzt*, *arzt, ärztin, *ärztin, dr, doktor*, hausarzt*, kinderarzt*, frauenarzt*, untersuchung*, vorsorgeuntersuchung*, befund*, mutter kind pass, orthopäd*, internist*, gynäkolog*, urolog*, neurolog*
physio: physio*, osteopath*, ergotherapie*, krankengymnastik, logopäd*, chiropraktiker*
tooth: zahn*, zahnarzt*, *zahnarzt, mundhygiene, kieferorthopäd*, zahnspange*, kfo, wurzelbehandlung
toothbrush: zähne putzen, zahnbürste*, zahnreinigung
pill: apotheke*, medikament*, tabletten*, rezept abholen, rezept, pille
syringe: impf*, *impfung, spritze, zeckenimpfung, grippeimpfung
blood: blutspende*, blutabnahme*, blut*, blutbild, plasmaspende
lungs: lungen*, lunge, lungenfunktion*, lungenarzt, pulmolog*
skin: hautarzt*, hautärztin, hautkontrolle, haut, dermatolog*, muttermal*
therapy: therapie*, *therapie, psycholog*, psychotherapie*, beratungsgespräch, supervision, coaching
eye: augen*, augenarzt*, augenärztin, sehtest
glasses: optiker*, brille*, kontaktlinsen
ear: hno, hörtest*, hörgerät*, ohrenarzt*, ohren*
brain: gehirn*, gedächtnis*, neurologie, mrt, kopf ct, meditationstraining, denksport
bone: röntgen*, knochen*, orthopädie, wirbelsäule
bandage: verband*, erste hilfe*, pflaster, wundversorgung, wundkontrolle
crutch: krücken, gips*, knieoperation, knie op, gipsabnahme
wheelchair: rollstuhl*, pflegeheim, altersheim, seniorenheim, pflegegeld
foot: fußpflege*, pediküre, podolog*, einlagen, fußmassage
inhaler: asthma*, inhalieren, inhalation, allergietest, allergie*
facemask: corona*, covid*, maske tragen, ffp2, schnelltest, pcr test
weight: abnehmen, wiegen, diät*, gewicht, weight watchers, ernährungsberatung
soap: händewaschen, seife*, hygiene*, desinfektion
lipstick: kosmetik*, schminken, make up, schminkkurs, permanent make up
hairdryer: föhn*, haare färben, strähnchen, hochsteckfrisur
massage: massage*, *massage, wellness*, spa
pregnancy: schwanger*, hebamme*, ultraschall*, geburtsvorbereitung*, mutterschutz
babybottle: stillgruppe, krabbelgruppe, babyflasche, tagesmutter*, karenz*
teddy: kindergarten*, kita*, spielgruppe*, kiga, kuscheltier*, krippe eingewöhnung, eingewöhnung
scissors: fris*, haarschnitt, haare schneiden, haare, barbier, barber
nails: nagelstudio, nägel*, maniküre, nagel*, gelnägel
tattoo: tattoo*, tätowier*, piercing*
yoga: yoga*, pilates*, meditation*, qigong, tai chi, stretching
sauna: sauna*, dampfbad, infrarotkabine
paw: tierarzt*, tierärztin, tierklinik*, haustier*, kastration
dog: hund*, hundeschule*, gassi*, welpe*, *hund
cat: katze*, kater, kätzchen, *katze
horse: pferd*, reiten*, reitstunde*, reitkurs, reitunterricht, ponyreiten, pony*, reitstall, voltigieren
cow: kuh, kühe, alm*, almabtrieb, viehscheid, bauernhof*, rinder*
pig: schwein, schweine*, ferkel, sau
sheep: schaf*, lamm, lämmer, schafschur
chicken: huhn, hühner*, henne, hahn, hendl
duck: ente, enten*, entenrennen
rabbit: hase, hasen*, kaninchen*, häschen
hamster: hamster*, meerschweinchen*
bird: vogel*, vögel*, wellensittich*, kanarienvogel
owl: eule*, uhu, eulen*
penguin: pinguin*
lion: löwe*, safari
monkey: affe, affen*, affenberg
giraffe: giraffe*
bear: bär, bären*
fox: fuchs, füchse
hedgehog: igel*
turtle: schildkröte*
snake: schlange, schlangen*, reptilien*
frog: frosch*, frösche, krötenwanderung
butterfly: schmetterling*, raupe*
ladybug: marienkäfer*, käfer*
dolphin: delfin*, delphin*
whale: wal, wale, walbeobachtung
shark: hai, haie
octopus: krake*, oktopus, tintenfisch*
crab: krabbe*, krebs*
deer: reh, rehe, hirsch*, wildpark*, tierpark*, jagd, jäger*
dinosaur: dino*, dinosaurier*, naturkundemuseum, naturhistorisches museum
unicorn: einhorn*
parrot: papagei*
mouse: maus, mäuse*
squirrel: eichhörnchen*
spider: spinne*
snail: schnecke*
aquarium: aquarium*, wasserwechsel, fische füttern, sea life
birdhouse: vogelhaus*, vögel füttern, nistkasten*
petfood: hundefutter, katzenfutter, tierfutter*, füttern, futter*
elephant: zoo*, elefant*, tiergarten
fish: fisch*, fischessen
bee: biene*, imker*, honigernte, wespen*
trampoline: trampolin*
baseball: baseball*, softball
ball: handball*, völkerball*, ballspiel*
swim: schwimm*, baden, strandbad, freibad*, therme, thermenbesuch, thermentag, badetag
pool: pool*, hallenbad*, schwimmbad*, wasserpark, erlebnisbad, aquapark
bike: radtour*, fahrrad*, radfahren, rad service, radservice, mountainbike*, e bike, radrennen, radausflug
run: lauf, laufen, joggen, marathon*, halbmarathon, stundenlauf, *lauf, lauftreff, sport, sporttag*, sportfest*, turnen, *turnen, dreikampf, training, *training, turnier, *turnier, leichtathletik*
skate: eislauf*, eislaufen, schlittschuh*, eisdisco, eislaufplatz
ski: ski, ski*, skifahren, skikurs*, skitag, skiurlaub, schikurs*, schifahren, langlauf*, skirennen
snowboard: snowboard*
soccer: fußball*, *fußball, länderspiel, champions league, bundesliga, em spiel, wm spiel, *fußballturnier
basketball: basketball*
tennis: tennis*
dumbbell: fitness*, fitnessstudio, krafttraining, gym, hanteltraining, crossfit, workout*
golf: golf, golfen, golfplatz, golfturnier, minigolf*
karate: karate*, judo*, taekwondo*, kampfsport*, aikido, selbstverteidigung*, jiu jitsu
ballet: ballett*, tanz*, tanzen, tanzkurs*, tanzstunde*, volkstanz, showtanz, tänzer*, tanzaufführung
horseshoe: hufschmied*, hufeisen, reitturnier*
climbing: klettern*, kletter*, kletterhalle, boulder*, kletterpark
football: american football, super bowl, superbowl, rugby*
hockey: hockey*, eishockey*
bowling: bowling*, bowlen, kegel*
fishing: angeln, fischen, angelschein, fischerprüfung
sled: rodeln, rodel*, schlittenfahren, schlitteln, schlitten
trophy: pokal*, siegerehrung*, meisterschaft*, finale, halbfinale, semifinale, *cup, landesmeisterschaft*, wettkampf*, *wettkampf, wettbewerb*, *wettbewerb
target: schießen, dart, darts*, dartturnier, schützen*, ziel, schießstand
skateboard: skateboard*, skatepark, skaten
volleyball: volleyball*, beachvolleyball*
tabletennis: tischtennis*, ping pong, pingpong
badminton: badminton*, federball*
boxing: boxen, boxtraining, kickboxen, boxkampf
archery: bogenschießen*, bogenparcours
surfing: surfen, surfkurs, windsurfen*, wellenreiten, surf*, stand up paddle
diving: tauchen, tauchkurs*, tauchgang, schnorcheln*, tauchschein
curling: curling*, eisstock*, eisstockschießen
rollerskate: rollschuh*, inlineskat*, inline skaten, rollerdisco
cricket: cricket
billiards: billard*, snooker
medal: medaille*, ehrung*, olympia*, olympische spiele, auszeichnung*
whistle: schiedsrichter*, schiri*, trillerpfeife
stopwatch: zeitmessung, stoppuhr, countdown, bestzeit
finishflag: ziellauf, zieleinlauf, rallye*, seifenkistenrennen
racecar: formel 1, autorennen, rennstrecke, motorsport*, kartfahren, gokart*, kart*
parachute: fallschirm*, paragleiten, gleitschirm*, tandemsprung
hikingboot: wandern*, wanderung*, wandertag*, bergtour*, hüttenwanderung, *wanderung
lifebuoy: rettungsschwimm*, wasserrettung*, bademeister
fencing: fechten*, fechtkurs
cardsgame: kartenspiel*, jassen, jass*, poker*, preisjassen, schnapsen, skat, kartenabend, uno abend
trip: ausflug*, *ausflug, tagesfahrt, exkursion*, klassenfahrt*, projektwoche*, sportwoche*, roadtrip*
plane: flug, flug*, flughafen*, abflug*, *flug, fliegen, rückflug, hinflug
train: zug, bahn, bahnfahrt, zugfahrt*, bahnhof*, öbb, db, sbb, interrail
bus: bus, busfahrt*, reisebus, busreise*, schulbus*
ship: kreuzfahrt*, schifffahrt*, schiff*, fähre*, dampfer*
tent: camping*, zelten*, zeltlager*, campen, zelt*, campingplatz
mountain: berge, berg, gipfel*, bergmesse, alpen*, gebirge, hütte*
beach: strand*, strandurlaub, meer, badeurlaub
bed: hotel*, übernachtung hotel, pension, airbnb, ferienwohnung*, bett*, matratze*, check in, check out
passport: reisepass*, pass, passamt, visum*, personalausweis verlängern, pass abholen
motorbike: motorrad*, moped*, mopedschein, motorradtour, mofa*
charger: ladestation*, e auto*, elektroauto*, wallbox*, ladekarte, laden
tire: reifen*, reifenwechsel, räderwechsel, winterreifen, sommerreifen, räder wechseln
globe: weltreise*, tag der erde, umwelttag, welt*, erdkunde
suitcase: koffer*, kofferpacken, packen, abreise, anreise
tram: straßenbahn*, tram, bim
subway: u bahn, s bahn, ubahn
taxi: taxi*, uber
ambulance: rettung, rettungsdienst*, sanitäter*, rotes kreuz, krankentransport
police: polizei*, anzeige erstatten
firetruck: feuerwehr*, *feuerwehr, feuerwehrübung
tractor: traktor*, landwirtschaft*, heuernte, mähdrescher
excavator: bagger*, aushub, erdarbeiten
crane: kran, baustelle*, richtfest, rohbau, gleichenfeier, firstfeier
helicopter: hubschrauber*, helikopter*
hotairballoon: heißluftballon*, ballonfahrt*
cablecar: seilbahn*, gondel*, bergbahn*, sessellift
scooter: roller*, vespa*, e scooter
camper: wohnmobil*, wohnwagen*, campingbus, camper*
sailboat: segeln, segel*, segelkurs*, bootsfahrt*, boot, bootsschein, regatta
canoe: kanu*, kajak*, rudern, rafting*, ruderboot, paddeln
map: schnitzeljagd*, schatzsuche*, landkarte*, stadtplan, route planen, wanderkarte
compass: orientierungslauf, kompass, geocaching*
signpost: wegweiser, weggabelung, stadtrundgang
lighthouse: leuchtturm*, nordsee*, ostsee*
castle: burg, burgbesichtigung, schloss*, ritterfest*, burgfest, festung
city: stadt, stadtführung*, städtereise*, stadtbummel, innenstadt
factory: fabrik*, werksbesichtigung, betriebsbesichtigung, werksführung
island: insel*, karibik, kanaren, mallorca
volcano: vulkan*, lanzarote
trafficlight: ampel*, fahrschule*, fahrstunde*, verkehrserziehung, fahrprüfung*, führerschein*, theorieprüfung
roadworks: straßensperre*, umleitung, bauarbeiten, straßenbau
parking: parkplatz*, parken, parkhaus, parkschein, parkpickerl
car: toyota, renault, bmw, vw, audi, mercedes, opel, skoda, auto, auto*, auto reparatur, auto service, autoservice, autohaus, pickerl*, tüv, hauptuntersuchung, werkstatt auto, kfz*, probefahrt, autowäsche
cleaning: putzen, putztag, putzfrau, reinigung*, frühjahrsputz, aufräumen, *reinigung, großputz, fensterputzer, müllsammeln
laundry: wäsche*, waschen, waschtag, bügelwäsche, waschmaschine*, wäscherei
tools: handwerker*, montage, werkstatt, ikea*, möbel aufbauen, aufbauen, tischler*, schreiner*, monteur*, bastelwerkstatt
paint: malerarbeiten, maler, ausmalen, streichen, wände streichen, wand streichen
plug: elektriker*, strom, stromablesung, stromabschaltung, stromausfall, steckdose*
tap: installateur*, wasserhahn, rohrbruch, klempner*, sanitär*, wasserabschaltung, wasserzähler*
chimney: rauchfangkehrer*, kaminkehrer*, schornsteinfeger*, kaminfeger*, kamin fegen
truck: umzug, umziehen, übersiedlung, übersiedeln, siedeln, lkw*, spedition, möbellieferung
key: schlüssel*, schlüsselübergabe, wohnungsübergabe, hausübergabe, schlüsseldienst
mower: rasen*, rasenmähen, mähen, mähroboter
watering: gießen, blumen gießen, bewässerung*
radiator: heizung*, heizungswartung, heizkörper*, thermenwartung, kundendienst heizung
parcel: paket*, dhl, päckchen
mail: post, brief, briefe, briefwahl, postamt, einschreiben
sofa: sofa*, couch*, möbel*, möbelhaus, fernsehabend sofa
lamp: lampe*, leuchte*, licht, beleuchtung
idea: idee*, brainstorming, ideen*
window: fenster*, fensterputzen, fenstertausch, rollladen*, jalousie*
door: tür, türen, haustür*, türschloss
bathtub: badezimmer*, badewanne*, badsanierung
shower: dusche*, duschen
toilet: klo*, wc, toilette*
fridge: kühlschrank*, gefrierschrank*, abtauen
oven: backofen*, herd, ofen
toaster: toaster, toast, toasts
dishes: geschirr*, abwasch*, geschirrspüler*, spülmaschine*, spüldienst
vacuum: staubsaug*, saugen
robotvacuum: saugroboter*, roborock, wischroboter
ironing: bügeln, bügeleisen
broom: kehren, kehrwoche*, besen, fegen, stiegenhaus
ladder: leiter, dachrinne*, dachdecker*, dach*, dachboden*
hammer: hammer, heimwerken, bauen, abriss, werkunterricht, werken, renovieren, renovierung*
saw: säge*, holzarbeiten, zimmerer*, holzwerkstatt
drill: bohren, bohrmaschine*, regal montieren
bricks: maurer*, mauer*, hausbau, fassade*, baumeister*, estrich*, fliesen*
shovel: umgraben, spaten*, spatenstich
wheelbarrow: schubkarre*, erde holen, gartenarbeit*, gartenbau
plant: pflanzen, umtopfen, zimmerpflanze*, gärtnerei, pflanzenmarkt, pflanzentausch
cactus: kaktus*, kakteen*
planting: baum pflanzen, bäume*, baumpflege*, obstbaum*, hecke*, heckenschnitt
solar: solar*, photovoltaik*, pv anlage, balkonkraftwerk
battery: batterie*, batterien wechseln, akku*
windmill: windrad*, windmühle*, windpark
oil: heizöl*, öl, öllieferung*, öltank*, ölwechsel, ölbrenner*
gas: gasflasche*, gas, gasableser, gastherme
firewood: brennholz*, holz, holz*, holz machen, holzlieferung, pellets*
fireplace: kamin, kaminabend, kachelofen*, schwedenofen
thermometer: fieber*, temperatur*, hitzefrei
meter: zählerstand*, zählerablesung*, zählertausch, stromzähler*, gaszähler*, ablesung
smokealarm: rauchmelder*, feueralarm*, probealarm, brandschutz*, sirenenprobe
router: internet*, wlan*, router*, glasfaser*, techniker internet
printer: drucker*, drucken, kopieren, 3d druck*, toner
garage: garage*, garagentor, garagenflohmarkt
pizza: pizza*, pizzeria, pizzaessen, italiener
grill: grillen, grill*, barbecue, bbq, grillfest*, grillabend, grillparty
icecream: eis, eis essen, eisdiele*, eisessen, eiscafé
wine: wein, wein*, weinprobe, weinfest*, heuriger, weinverkostung, törggelen, vinothek
burger: burger*, mcdonalds, mcdonald s, burger king
cocktail: cocktail*, aperitif, cocktailbar, apero, sundowner
breakfast: frühstück*, *frühstück, brunch*, weißwurstfrühstück
cookie: kekse*, keks*, plätzchen*, kekse backen, weihnachtsbäckerei, guetzli
beer: bier*, stammtisch*, *hock, hock, frühschoppen*, brauerei*, ausschank, biergarten, oktoberfest*, kneipe*, beisl
coffee: kaffee*, *kaffee, café, kaffeeklatsch, kaffeetrinken
cook: kochen, kochkurs*, backen, backkurs, kochabend, thermomix*
plate: eassa, *eassa, eassa gehen, essen gehen, mittagessen, abendessen, restaurant*, essen, mittag, gasthaus*, gasthof, wirtshaus, dinner, tisch reserviert, tisch reservieren, tisch, tischreservierung, firmenessen
apple: apfel*, äpfel*, apfelernte, obst*
banana: banane*
strawberry: erdbeer*, beeren*
cherry: kirsche*, kirschen*
grapes: weinlese, trauben*, traubenlese, wimmet
lemon: zitrone*, limonade
orange: orange, orangen*, mandarine*
pear: birne*
pineapple: ananas
watermelon: melone*, wassermelone*
avocado: avocado*
tomato: tomate*, paradeiser*
carrot: karotte*, möhre*, rüebli*, gemüse*
corn: mais, maislabyrinth, maiskolben, popcornmais
mushroom: pilze*, schwammerl*, pilz*, schwammerlsuche
salad: salat*, vegan*, vegetarisch*
bread: brot*, bäcker, bäckerei, brotbacken, jause
croissant: croissant*, gipfeli, kipferl
pretzel: breze*, brezel*
sandwich: sandwich*, jausenbrot, butterbrot
hotdog: hotdog*, hot dog*, würstel*, bratwurst*, würstchen*, wurst*
fries: pommes*, imbiss*
taco: taco*, mexikaner, mexikanisch*, burrito*
sushi: sushi*, japaner
noodles: nudeln*, asiate, chinese, chinesisch essen, ramen, wok*, spaghetti*, pasta*
soup: suppe*, eintopf, suppentag
steak: steak*, steakhouse
drumstick: hähnchen*, backhendl*, brathendl, grillhendl, chicken wings
meat: fleisch*, fleischerei, metzger*, schlachten, schlachttag, wildfleisch
cheese: käse*, raclette*, sennerei, käserei, kässpätzle, kässpätzleessen
milk: milch*
tea: tee, teetrinken, teeparty, tee trinken
juice: saft*, smoothie*, mosten, apfelsaft
water: wasser, wasser trinken, wasserkisten, getränke, getränke*
champagne: sekt*, champagner*, sektempfang*, prosecco, umtrunk, anstoßen, neujahrsempfang
whisky: whisky*, whiskey*, gin tasting, schnaps*, rum tasting
donut: donut*, krapfen*, berliner essen, faschingskrapfen
cupcake: cupcake*, muffin*, kuchenverkauf
pie: kuchen*, torte*, strudel*, apfelkuchen
chocolate: schokolade*, schoko*
candy: süßigkeiten*, bonbon*, nikolosackerl
lollipop: lutscher, lolli*, schlecker
popcorn: popcorn*, filmabend*
honey: honig*
jam: marmelade*, marmelade einkochen, einkochen
pancakes: pfannkuchen*, palatschinken*, kaiserschmarrn*
waffle: waffel*
fondue: fondue*
shopping: einkauf*, *einkauf, einkaufen, shopping*, supermarkt*, markt, *markt, wochenmarkt*, bummeln, hofer, spar, lidl, aldi
money: geld*, bank, banktermin, bankberater*, steuer*, steuerberater*, steuererklärung, überweisung, miete*, krypto*, versicherung*, kredit*, finanzamt, crypto, liquidität
salary: gehalt*, lohn*, lohnverhandlung*, gehaltsgespräch*, zahltag, gehaltserhöhung
piggybank: weltspartag*, sparen, sparschwein, sparbuch, bausparer*, taschengeld*
fleamarket: flohmarkt*, *flohmarkt, tauschbörse, basar*, bazar, trödelmarkt, kleidertausch, kinderkleiderbasar
christmas-market: weihnachtsmarkt*, christkindlmarkt*, adventmarkt*, adventsmarkt*, christkindlesmarkt
music: singen, chor*, *chor, chorprobe*, musik*, musikschule*, *musik, singstunde, blasmusik*, ensemble*, orchester*, musikverein, vorspielabend, vorspiel
guitar: gitarre*, gitarrenunterricht, ukulele*, bassunterricht
piano: klavier*, keyboard*, klavierstunde, klavierunterricht, orgel*
drum: schlagzeug*, trommel*, cajon, percussion
violin: geige*, violine*, cello*, geigenunterricht, streichorchester
trumpet: trompete*, posaune*, tuba, horn unterricht, flügelhorn, blockflöte*, flöte*, saxophon*, klarinette*
accordion: akkordeon*, ziehharmonika*, harmonika*, steirische
vinyl: schallplatte*, plattenbörse, dj, dj set
radio: radio*, funk, funkübung
speaker: rave*, technoparty, soundcheck, lautsprecher*, boxen aufbauen
microphone: karaoke*, konzert*, *konzert, open mic, auftritt*, *auftritt, live musik, band*, festival*, open air*
headphones: podcast*, hörbuch*, kopfhörer*, hörspiel
tv: fernseh*, tv, netflix*, serienabend, tatort, songcontest, song contest, eurovision
gamepad: gaming*, zocken, playstation, xbox, nintendo*, lan party, videospiel*, konsole*
dice: spieleabend*, brettspiel*, spielenachmittag*, spieletreff*, würfel*, pen and paper, spiele*
chess: schach*
puzzle: puzzle*, escape room*, escaperoom*, rätsel*, quiz*
kite: drachensteigen, drachen steigen, drachen*
bricksgame: lego*, legoland, duplo
blocks: spielplatz bauklötze, bauklötze, spielzeug*, spielen
robot: robotik*, roboter*, programmierkurs kinder
camera: foto*, fotoshooting*, fotograf*, schulfotograf*, klassenfoto*, shooting
museum: museum*, *museum, ausstellung*, galerie*, vernissage*, kunsthaus
theater: theater*, *theater, aufführung*, *aufführung, musical*, oper, operette, vorstellung, schauspiel*, kleinkunst, premiere*
comedy: comedy*, kabarett*, comedian, poetry slam*, stand up
rehearsal: probe, proben, *probe, generalprobe*, hauptprobe, theaterprobe*
magic: zauber*, zaubershow, zauberer
clown: clown*, kasperl*, kasperletheater, puppentheater
circus: zirkus*, circus*
film: kino*, film*, kinoabend, openairkino, premiere kino
ferriswheel: riesenrad*, kirmes*, kirtag*, prater*, volksfest*, rummel, messepark
rollercoaster: freizeitpark*, achterbahn*, europapark*, europa park, disneyland, vergnügungspark, funworld, skyline park, erlebnispark
carousel: karussell*, ringelspiel
playground: spielplatz*, indoorspielplatz
swing: schaukel*
sandcastle: sandkasten*, sandburg*, sandspielen
picnic: picknick*
comic: comic*, manga*, comic con, cosplay*
knitting: stricken, strickkurs, häkeln, stricktreff, handarbeit*, wolle*
sewing: nähen, nähkurs*, nähmaschine*, schneider*, änderungsschneiderei
pottery: töpfer*, keramik*
palette: malkurs*, malen, basteln*, bastel*, kunst*, zeichnen, zeichenkurs, bildnerische erziehung
painting: bild aufhängen, gemälde*, bilder*, kunstgalerie
discoball: disco*, disko*, clubbing*, club, partynacht, feiern gehen, tanzabend, ausgehen
binoculars: sternwarte besuch, vogelbeobachtung*, fernglas*, aussicht*
balloon: kindergeburtstag deko, luftballon*, einweihung*, einweihungsparty, eröffnung*, *eröffnung
gift: geschenk*, wichteln*, bescherung*, engerl bengerl
ticket: tickets*, ticket*, eintrittskarten, vorverkauf*, karten abholen
opendoor: tag der offenen tür, tag der offenen türe, offene tür, infotag*, schnuppertag*, schnuppern, schnupperlehre
book: buch*, bücherei*, bücher*, lesung*, lesekreis, buchclub, lesen, lernen, nachhilfe*, lesenacht
library: bibliothek*, bücher zurückgeben, bücherregal
exam: schularbeit*, *schularbeit, prüfung*, *prüfung, test, *tests, klausur*, abgabe, referat*, portfolio, matura*, abitur*, klassenarbeit*, sa, vokabeltest, lernzielkontrolle
school: schule, sommerschule, schul*, schulbeginn, schulanfang*, schulschluss, erster schultag, elternsprechtag*, sprechtag*, elternabend*, volksschule*, gymnasium*, einschulung*, schuleinschreibung, elternverein*, suppl*, supplierung*
graduation: abschluss*, abschlussfeier*, sponsion*, promotion*, diplomfeier*, maturafeier, abiball, maturaball, zeugnisverleihung
backpack: schulrucksack, rucksack*, schultasche*, schulsachen*, skiwoche packen, turnsachen
timetable: stundenplan*, dienstplan*, zeitplan*, fahrplan*, frühaufsicht, aufsicht*, *aufsicht, pausenaufsicht
grades: notenkonferenz*, noten*, zeugnis*, notenschluss, notenabgabe, klassenkonferenz*, benotung
blackboard: lehrer*, lehrprobe, vertretung, klassenforum*, schulforum*, klassenvorstand
certificate: zertifikat*, urkunde*, diplom*, bescheinigung*, bewerbung*
subject-math: mathe*, mathematik*, m sa, m schularbeit, m test, m schularbeiten
subject-language: deutsch schularbeit, d sa, e sa, f sa, l sa, englisch*, französisch*, latein*, spanischkurs, sprachkurs*, d schularbeit, e schularbeit, e test, d test, f test, l test, vokabel*, deutschkurs, sprachreise*
subject-biology: biologie*, bio test, bio referat, bu test, biotest
subject-physics: physik*, ph test, physiktest
subject-geography: geografie*, geographie*, gw test, gwk test, geo test, geotest
subject-history: geschichte*, gs test, ge test, gpb test, geschichtetest
flask: chemie*, labor*, ch test, experiment*, chemietest
dna: genetik*, dna, gentest
microscope: forschung*, mikroskop*, wissenschaft*
telescope: astronomie*, sternwarte*, teleskop*, sternschnuppen*, sterne schauen, perseiden
planet: planetarium*, weltraum*, mondfinsternis, sonnenfinsternis
rocket: raketenstart*, projektstart*, launch, go live, kickoff, kick off, release*
calculator: buchhaltung*, budget*, abrechnung*, *abrechnung, kalkulation*, inventur*
ruler: vermessung*, technisches zeichnen, tz*, geometrie*, aufmaß*
folder: ablage, unterlagen*, akten*, ordner*, dokumentation
magnifier: suche*, prüfen, recherche*, fundbüro, inspektion*
chart: quartalszahlen, umsatz*, bericht*, controlling, report*, börse*, aktien*
piechart: statistik*, auswertung*, umfrage*
handshake: vertrag*, verhandlung*, vorstellungsgespräch*, bewerbungsgespräch*, kundentermin*, kunden*, geschäftsessen, unterzeichnung
team: team*, teambuilding*, teamsitzung, betriebsausflug, betriebsversammlung, firmenfeier*, workshop*, generalversammlung*, jahreshauptversammlung, versammlung*, *versammlung
idcard: ausweis*, personalausweis*, id austria, mitgliedsausweis, handysignatur
server: server*, backup*, wartungsfenster
code: programmier*, coding*, hackathon*, sprint*, deploy*, coder dojo, informatik*
laptop: computer*, laptop*, pc, homeoffice*, home office, webinar*, online kurs, edv*, it*
smartphone: handy*, smartphone*, sim karte, handyvertrag, iphone*
tablet: tablet*, ipad*
phone: anruf*, telefon*, call, anrufen, *telefonat, zoom*, videokonferenz*, teams call, telko
megaphone: durchsage, werbung*, marketing*, kampagne*, ankündigung
newspaper: zeitung*, presse*, interview*, magazin*
presentation: präsentation*, präsentieren, vortrag*, vorträge, *vortrag, fortbildung*, seminar*, schulung*, kurs, *kurs, *seminar, konferenz tagung, tagung*, kongress*
briefcase: dienstreise*, geschäftsreise*, büro*, messebesuch, geschäftlich*, firma*
talk: konferenz*, *konferenz, besprechung*, *besprechung, gespräch*, *gespräch, sitzung*, *sitzung, meeting*, *meeting, kel, kel gespräch*, jour fixe, abstimmung, elterngespräch*, diskussion*, forum, beratung*
checklist: todo*, to do, checkliste*, planung*, *planung, vorbereitung*, *vorbereitung, organisieren
note: erinnerung*, notiz*, nicht vergessen, merken, frist*, deadline*, abgabefrist, kündigungsfrist
clock: zeitumstellung*, sommerzeit*, winterzeit*, uhr umstellen, wecker*
repair: reparatur*, reparieren, wartung*, *wartung, service, *service, repair café, kundendienst*
gear: maschinen*, einstellungen, technik*, automatisierung*
welding: schweißen, schweiß*, schweißkurs, schlosser*, metallbau*
milling: fräsen, fräs*, cnc*, drehen, drehbank
jobcenter: ams, arbeitsamt*, jobcenter*, arbeitsagentur, arbeitslos*, arbeitssuche
volunteers: helfer*, helferfest*, ehrenamt*, freiwillige*, arbeitseinsatz, verein*, *verein, gemeinschaftsarbeit
fire: lagerfeuer*, funken*, funkenabbrennen, osterfeuer*, sonnwendfeuer*, sonnwend*, johannisfeuer
scouts: pfadfinder*, jungschar*, jugendlager*, jungscharlager, ferienlager*, sommerlager*, *lager
friends: freunde*, freundin*, freund, freundestreffen, treffen mit, klassentreffen*, jahrgangstreffen, wiedersehen
ladiesnight: mädelsabend*, mädls*, mädelstag, junggesellinnen*, mädelsrunde, frauenabend, frauenrunde, damenabend
demo: demo, demonstration*, streik*, kundgebung*, protest*, warnstreik
ballot: wahl, *wahl, wahltag*, wahlen, landtagswahl*, nationalratswahl*, bundestagswahl*, gemeinderatswahl*, volksabstimmung*
scales: anwalt*, anwältin, notar*, gericht*, rechtsanwalt*, verhandlung gericht, scheidung*, rechtsberatung
testament: testament*, erbschaft*, nachlass*, verlassenschaft*, vorsorgevollmacht, patientenverfügung
document: formular*, antrag*, dokument*, gemeindeamt, bürgeramt, rathaus, amt, behörde*, bezirkshauptmannschaft, bh, anmeldung*, *anmeldung, anmeldeschluss
privacy: datenschutz*, dsgvo*, passwort*, passwörter
shield: sicherheit*, bundesheer, musterung*, stellung bundesheer, zivildienst*, wehrdienst*, bundeswehr*
viewing: besichtigung*, *besichtigung, wohnungsbesichtigung*, hausbesichtigung*, wohnung*, makler*, immobilien*
sportshall: turnhalle*, sporthalle*, turnsaal*, hallentraining, geräteturnen, turnverein
heart: valentinstag*, date, date night, rendezvous, pärchen*, zeit zu zweit
umbrella: schirm*, regenschirm, schlechtwetter*
mom: muttertag*
dad: vatertag*
family: familientag*, familienfest*, familientreffen*, familienfeier*, familie*, verwandt*, familienrat
winter: weihnachtsferien, winterferien*, schneemann*, winterfest*, wintereinbruch, winterbeginn, winter*
snowflake: schnee, schneefall*, frost, erster schnee, schnee*, eiszeit
snowshovel: schneeschaufeln, schneeräum*, schnee schaufeln, winterdienst*, schneeschippen
leaf: herbst*, herbstferien, herbstbeginn, laub*, laub rechen
flower: pfingstferien, frühling*, garten*, blumen*, blumenmarkt, frühjahr*, floristin, florist*, osterglocken
sunflower: sonnenblume*
tulip: tulpe*, frühlingsbeginn, frühlingsanfang, frühlingsfest
rose: rose, rosen, blumenstrauß, rosen*
acorn: eichel*, kastanien*, kastanien sammeln, nüsse*, wald, waldtag*, waldkindergarten, waldspielgruppe
sun: ferien, *ferien, feiertag*, schulfrei, frei, freier tag, sommerbeginn, sommer*, sonnenbaden, brückentag, fenstertag, zeitausgleich, urlaubstag
palm: sommerferien, hauptferien, große ferien, sommerurlaub
sunglasses: sonnenbrille*, sonnencreme*
swimsuit: badehose*, badeanzug*, badesachen*, schwimmsachen, bikini*
flipflops: badeschlapfen, flip flops, flipflops, badeschuhe
mittens: handschuhe*, winterkleidung*, schneeanzug*
rain: regen*, regentag
thunderstorm: gewitter*, unwetter*
rainbow: regenbogen*, pride*, csd, christopher street day
wind: sturm*, wind, föhnsturm, sturmwarnung
cloudy: wetter*, bewölkt
sunrise: sonnenaufgang*, sonnenuntergang*, frühschicht*, sommersonnenwende
moon: übernacht*, schlafen, vollmond*, neumond, nachtdienst*, nachtschicht*, pyjamaparty, *übernachtung, lange nacht*, bettgehzeit
tree: weihnacht*, christtag, heiliger abend, heilig abend, heiligabend, stefanitag, stephanstag, stefanstag, christbaum*, zweiter weihnachtstag, weihnachtsfeier*, *weihnachtsfeier, weihnachten
wreath: advent*, adventkranz*, adventskranz*, erster advent
santa: nikolaus*, nikolo*, weihnachtsmann, klausabend, samichlaus
candycane: zuckerstange*
gingerbread: lebkuchen*
sleigh: pferdeschlitten*, schlittenfahrt*, kutschenfahrt
reindeer: rentier*, rudolph
bells: glocken*, glockenläuten, weihnachtssingen
stocking: nikolausstiefel, nikolostiefel, adventskalender*, adventkalender*
snowglobe: schneekugel*, winterzauber*, winterwunderland
ornament: christbaum schmücken, baum schmücken, weihnachtsdeko*, christbaumkugeln, christbaumschmuck
dove: frieden*, pfingstsonntag, heiliger geist
angel: engel, engel*, krippenspiel*, christkind*, schutzengel*
egg: osterferien, oster*, gründonnerstag, ostermontag, ostersonntag, karsamstag, eier*
easterbasket: osterkorb*, osternest*, ostereiersuche*, eiersuche*, speisenweihe
lantern: laternen*, martinsfest*, laternenfest*, st martin, martinstag, laternenumzug*, sankt martin
pumpkin: halloween*, kürbis*
ghost: geister*, gespenster*, geisterbahn, gespenst
witch: hexe*, hexen*, walpurgis*, hexennacht
bat: fledermaus*, fledermäuse, vampir*, batman*
mask: fasching*, karneval*, fasnacht*, fastnacht*, narren*, kostüm*, maskenball*, faschingsumzug, verkleiden, rosenmontag, faschingsdienstag, guggenmusik, fasnat*
firework: silvester*, neujahr*, feuerwerk*, jahreswechsel
crown: heilige drei könige, dreikönig*, hl drei könige, königs*, sternsinger*, könige
flag: nationalfeiertag*, staatsfeiertag, tag der arbeit, landesfeiertag, unabhängigkeitstag, erster mai, 1 mai
clover: glücks*, st patrick s day, st patricks day, lotto*, tombola*, kleeblatt, lotterie
turkey: thanksgiving*, truthahn*, martinigans*, gansl*
menorah: chanukka*, hanukkah
crescent: ramadan*, zuckerfest*, opferfest*, eid, bayram, fastenbrechen
party: party*, *party, feier, *feier, fest, *fest, fescht, *fescht, geburtstagsparty, fete, *ball, ball, *hock fest
flag-at: österreich*, tirol, linz, kärnten, steiermark
flag-de: deutschland*, tag der deutschen einheit, bayern
flag-ch: schweiz*, zürich, basel, bern, st gallen, bundesfeier
flag-it: italien*, südtirol, gardasee, toskana, sizilien, sardinien, jesolo
flag-fr: frankreich*, elsass, nizza, korsika, bretagne
flag-es: spanien*, madrid, valencia, andalusien, ibiza
flag-pt: portugal*, madeira, algarve, porto
flag-nl: niederlande*, holland*, rotterdam
flag-be: belgien*, antwerpen
flag-lu: luxemburg*
flag-ie: irland*, dublin
flag-gb: england*, großbritannien, vereinigtes königreich
flag-sct: schottland*, edinburgh
flag-dk: dänemark*
flag-se: schweden*, stockholm, midsommar
flag-no: norwegen*, oslo, nordkap
flag-fi: finnland*, helsinki, lappland
flag-is: island, islandreise
flag-ee: estland*, tallinn
flag-lv: lettland*, riga
flag-lt: litauen*, vilnius
flag-pl: polen, warschau, krakau, danzig
flag-cz: tschechien*, brünn
flag-hu: ungarn*, plattensee
flag-ro: rumänien*, bukarest
flag-bg: bulgarien*, sofia reise, goldstrand
flag-gr: griechenland*, kreta, korfu, rhodos
flag-hr: kroatien*, zagreb, istrien, split, dubrovnik
flag-ua: ukraine*, kiew
flag-tr: türkei*, antalya
flag-eu: europatag*, europawahl*, eu wahl, europa
flag-us: usa, amerika*, kalifornien, florida, los angeles
flag-ca: kanada*, toronto
flag-br: brasilien*
flag-ar: argentinien*, buenos aires
flag-jp: japan, japanreise
flag-cn: china, chinareise
flag-in: indien*
flag-th: thailand*, phuket
flag-jm: jamaika*, reggae*
raisedbed: hochbeet*, gemüsebeet*, beet anlegen, beete*
weeds: unkraut*, jäten, unkraut jäten, löwenzahn*
pruning: baumschnitt*, baum schneiden, bäume schneiden, obstbaumschnitt*, obstbäume schneiden, rosen schneiden, rosenschnitt, rebschnitt, sträucher schneiden, strauchschnitt
descale: entkalk*, kaffeemaschine entkalken, wasserkocher entkalken
filter: filter, filterwechsel*, filter wechseln, filter tauschen, filter reinigen, luftfilter*, wasserfilter*, pollenfilter*, lüftungsfilter*
curtains: vorhang, vorhänge*, gardine*, vorhänge waschen, rollo, rollos
carpet: teppich*, teppichreinigung
clothesdonation: altkleider*, kleidersammlung*, kleiderspende*, kleidercontainer*
hazardous: problemstoff*, sondermüll*, schadstoff*, giftmüll*, altöl, problemmüll
fuel: tanken, volltanken, auto tanken, tankstelle*, benzin, diesel
vignette: vignette*, autobahnvignette, maut, mautvignette
rentalcar: mietauto*, mietwagen*, leihwagen*, leihauto*, carsharing
invoice: rechnung*, *rechnung, zahlung fällig
contractend: kündigung*, kündigen, *kündigung, abo kündigen, vertrag kündigen, vertragsende, abo läuft ab, vertrag läuft aus
voucher: gutschein*, *gutschein, gutschein einlösen, rabatt*
warranty: garantie*, *garantie, gewährleistung*
returns: rücksendung*, retoure*, zurückschicken, rückgabefrist, umtausch*
donation: spende, spenden, spendenaktion*, spendenlauf, sammelaktion
blood: blut spenden
colonoscopy: darmspiegelung*, koloskopie*, magenspiegelung*, gastroskopie*, darmkrebsvorsorge
deworming: entwurm*, wurmkur*, wurmtablette*
period: periode, menstruation*, regelblutung, zyklus
fertility: eisprung*, kinderwunsch*, fruchtbare tage, ivf
supportgroup: selbsthilfe*, anonyme alkoholiker, trauergruppe*
eyelashes: wimpern*, lashes, wimpernverlängerung, wimpernlifting
waxing: waxing*, sugaring, enthaarung*, haarentfernung*, epilieren
sunbed: solarium*, sonnenstudio*, sonnenbank
dirndl: dirndl*, tracht*, lederhose*
shoemaker: schuster, schuhmacher*, schuhe reparieren, neue sohlen
padel: padel*, squash*
sup: stand up paddling, stand up paddle*, stand up paddeln, sup, sup tour
wrestling: ringen, ringer*, ringkampf*, wrestling*
canyoning: canyoning*, schluchting*
bungee: bungee*, bungy*
quad: quad, quadtour*, quad fahren
segway: segway*, e scooter tour
krampus: krampus*, perchten*, tuifl*
mosque: moschee*, freitagsgebet*
confession: beichte*, beichtgespräch
ashcross: aschermittwoch*, aschenkreuz
fasting: fasten, fastenzeit*, heilfasten, fastenkur, intervallfasten, fastentag
gravestone: friedhof*, grab, grabpflege*, gräber*, gräbersegnung, grabstein*
bouncycastle: hüpfburg*, springburg*
modelmaking: modellbau*, modelleisenbahn*, modellflug*, modell bauen
drone: drohne*, drohne fliegen, drohnenflug*
diary: tagebuch*
kebab: döner*, dönerstag, kebab*, kebap*, dürüm*, falafel*, gyros*
update: softwareupdate*, software update*, firmware*, systemupdate*, updates
alarmsystem: alarmanlage*, einbruchschutz*
flood: hochwasser*, überschwemmung*
blasting: sprengung*, *sprengung, bombenentschärfung*
swim: *schwimmen
health: kardiolog*, herz ultraschall, belastungs ekg, ekg
dumbbell: zumba*, aerobic*, bauch beine po
lantern: martinsumzug*, martinssingen
cow: alpabtrieb*, viehschau*
motorbike: motocross*, enduro*
briefcase: praktikum*, *praktikum, lehrstelle*, lehrbeginn, ausbildungsbeginn
blackboard: vorlesung*, *vorlesung, uni vorlesung, hörsaal*
graduation: bachelorarbeit*, masterarbeit*, diplomarbeit*
grandma: senioren*
fleamarket: *basar
ring: juwelier*, goldschmied*
ballot: volksbegehren*
cleaning: ausmisten, keller ausmisten, entrümpel*
presentation: infoabend*, informationsabend*
palmsunday: palmsonntag*, palmbuschen*, palmkätzchen, palmweihe
goodfriday: karfreitag*, kreuzweg*
corpuschristi: fronleichnam*
maypole: maibaum*
womensday: weltfrauentag*, frauentag*, internationaler frauentag
aprilfools: aprilscherz*, 1 april, erster april
poppy: volkstrauertag*, heldengedenktag
candle: totensonntag*, ewigkeitssonntag
harvest: erntedank*, erntefest*
lucia: luciafest*, lucia, luzia, luciatag
barbara: barbaratag*, barbarazweig*
goose: martinigansl*, martinsgans*, ganslessen, gansessen, gans, gänse*, martini
starofdavid: pessach*, purim*, rosch ha schana, rosch haschana, jom kippur, sukkot, laubhüttenfest, schawuot, sabbat, schabbat, bar mizwa, bat mizwa
lotus: vesakh*, vesak*, buddha*
diya: diwali*, lichterfest
colorpowder: holi, holi fest
redlantern: chinesisches neujahr, chinesisches neujahrsfest, mondneujahr, frühlingsfest china
kinara: kwanzaa
dove: pfingst*
church: buß und bettag*, bettag, eidgenössischer bettag, reformationstag*, mariä geburt, mariä lichtmess, lichtmess, josefitag, josefstag, josefi, weißer sonntag, herz jesu*, christkönig*, patrozinium*, leopolditag, leopoldi, rupertitag, epiphanie, namenstag*
crescent: aschura*, mevlid*, mawlid*, lailat al qadr
tulip: nouruz*, newroz*, nowruz*
mask: schmutziger donnerstag, gumpiger donnerstag, weiberfastnacht*, altweiber*, unsinniger donnerstag
fire: johannistag*, johannisnacht, sechseläuten
firetruck: florianitag*, floriani
deer: hubertustag*, hubertusmesse
target: knabenschiessen
ferriswheel: kirchweih*, chilbi*, kerwe, kerb, jahrmarkt*
playground: kindertag*, weltkindertag*, tag des kindes
globe: tag der umwelt, umwelttag*, earth day
flag: tag der fahne, bundesfeiertag, landesfeiertag*
champagne: berchtoldstag, bärzelistag
snowflake: eisheilige*
rain: siebenschläfer*
shopping: cyber monday, singles day
flag-ch: näfelser fahrt, genfersee, lausanne, winterthur
flag-us: juneteenth, martin luther king day, presidents day, chicago, miami, boston, hawaii, orlando
flag-de: frankfurt, stuttgart, leipzig, dresden, nürnberg, heidelberg, bremen, düsseldorf, hannover, freiburg, augsburg, regensburg, rothenburg, ulm, trier, lübeck, rostock
flag-at: klagenfurt, villach, wörthersee
flag-fr: marseille, straßburg, lyon, bordeaux, colmar, cannes
flag-it: verona, neapel, turin, bologna, triest, meran, bozen, siena, rimini, lignano, bibione, comer see, amalfi, capri
flag-es: sevilla, granada, malaga, gran canaria
flag-gb: liverpool, manchester, oxford, cambridge
flag-be: brügge, gent
castle: neuschwanstein, schönbrunn, versailles
city: städtetrip*, städteurlaub, bratislava, pressburg, ljubljana, laibach, belgrad, sarajevo, sofia, abu dhabi, hongkong, seoul, mumbai, delhi, vaduz, monaco, tel aviv, johannesburg, melbourne, vancouver, montreal, taipeh, hanoi
city-paris: paris, eiffelturm, louvre
city-london: london, big ben
city-rome: rom, kolosseum, vatikan
city-pisa: pisa, schiefer turm
city-venice: venedig, gondelfahrt venedig, gondola
city-florence: florenz
city-milan: mailand
city-berlin: berlin, brandenburger tor
city-munich: münchen
city-cologne: köln, kölner dom
city-hamburg: hamburg, elbphilharmonie, reeperbahn
city-vienna: wien, stephansdom
city-salzburg: salzburg
city-graz: graz
city-innsbruck: innsbruck, goldenes dachl
city-hallstatt: hallstatt
city-lucerne: luzern
city-zermatt: zermatt, matterhorn
city-geneva: genf
city-amsterdam: amsterdam
city-brussels: brüssel, atomium
city-copenhagen: kopenhagen
city-reykjavik: reykjavik
city-lisbon: lissabon
city-barcelona: barcelona, sagrada familia
city-prague: prag, karlsbrücke
city-budapest: budapest
city-athens: athen, akropolis
city-santorini: santorin, santorini, mykonos
city-istanbul: istanbul
city-moscow: moskau, st petersburg
city-newyork: new york, nyc, manhattan, freiheitsstatue
city-sanfrancisco: san francisco, golden gate
city-lasvegas: las vegas
city-washington: washington
city-seattle: seattle
city-rio: rio de janeiro, rio
city-mexico: mexiko*, mexico city, chichen itza, cancun
city-dubai: dubai
city-cairo: kairo, ägypten*, pyramiden, hurghada, luxor
city-marrakesh: marrakesch, marokko*
city-capetown: kapstadt, südafrika*
city-jerusalem: jerusalem
city-mecca: mekka, hadsch, umrah
city-agra: agra, taj mahal
city-beijing: peking
city-shanghai: shanghai
city-kualalumpur: kuala lumpur, malaysia*
city-singapore: singapur
city-sydney: sydney, australien*, neuseeland*
city-tokyo: tokio, tokyo
city-kyoto: kyoto, osaka
city-bangkok: bangkok
island: bali, malediven, malta, zypern, mauritius
volcano: teneriffa
`,
  weak: `
update: update
water: trinken
bed: ausschlafen
school: *betreuung
parcel: lieferung*, *lieferung, zustellung, liefertermin*
ball: vs, spiel gegen
house: besuch*, *besuch, treffen, haus, zuhause, daheim, hausverwaltung, eigentümer*, miteigentümer*
mom: mama, mami, mutter, mutti
dad: papa, papi, vater, dad
grandma: oma, omi, großmutter, uroma, omas
grandpa: opa, opi, großvater, uropa, opas
family: eltern, kinder, großeltern, geschwister, cousin*, cousine*, tante, onkel
gear: arbeit*, schicht, *schicht, dienst, *dienst, bereitschaft*, arbeiten, job
trip: reise, *reise
palm: urlaub*, *urlaub, betriebsurlaub
doctor: kontrolle, nachkontrolle, kontrolltermin
church: kirche*, messe, gottesdienst*, christi himmelfahrt, himmelfahrt, mariä himmelfahrt, fronleichnam, mariä empfängnis, reformationstag, wallfahrt*, *messe, pfarr*, buß und bettag
shopping: holen, abholen, kaufen, besorgen, abholung
calendar: termin, termine, kalender, datum
baby: baby, babys
paw: tier*
film: serie
school: unterricht, *unterricht, *stunde, klasse, klassen*, hort, betreuung
sofa: ausruhen, entspannen, faulenzen, freizeit
plug: led*
`,
};
