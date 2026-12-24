/* MyGame – Erweiterung des Fragenkatalogs (wird nach fragen.js geladen und angehängt)
   Zusätzliches Format:  >Frage|1. Eintrag|2. Eintrag|3. Eintrag   (Reihenfolge-Frage, Einträge in RICHTIGER Reihenfolge) */
(function () {
  var X = {
    allg: {
      k: [
        'Wie viele Räder hat ein Auto normalerweise?|*4|3|6',
        'Welche Farbe hat frischer Schnee?|*Weiß|Blau|Gelb',
        'Was zeigt eine Uhr an?|*Die Zeit|Das Wetter|Die Temperatur',
        'Wie viele Seiten hat ein Quadrat?|*4|3|5|6',
        'Welcher Tag kommt nach Freitag?|*Samstag|Sonntag|Donnerstag',
        'Was nimmt man mit, wenn es regnet?|*Einen Regenschirm|Eine Sonnenbrille|Einen Schlitten',
        'Wer versteckt in Deutschland an Ostern die Eier?|*Der Osterhase|Der Weihnachtsmann|Der Storch',
        'Welche Farbe hat ein Feuerwehrauto meistens?|*Rot|Grün|Blau',
        '>Bringe die Tageszeiten in die richtige Reihenfolge:|Morgen|Mittag|Abend|Nacht',
        '>Sortiere die Tiere von klein nach groß:|Maus|Katze|Pferd|Elefant'
      ],
      l: [
        'Wie viele Tage hat ein normales Jahr (kein Schaltjahr)?|*365|360|366|364',
        'Wie viele Wochen hat ein Jahr ungefähr?|*52|48|56|60',
        'Welche Farbe hat der mittlere Streifen der deutschen Flagge?|*Rot|Schwarz|Gold|Weiß',
        'Wie viele Ecken hat ein Sechseck?|*6|5|7|8',
        'Was ist die Hälfte von 100?|*50|25|40|60',
        'Welcher Monat hat die wenigsten Tage?|*Februar|April|Juni|November',
        'In welchem Monat ist Heiligabend?|*Dezember|November|Januar',
        'Was ist das Gegenteil von „laut“?|*leise|schnell|hell|warm',
        '>Sortiere die Monate nach dem Kalender:|März|Mai|August|Oktober',
        '>Sortiere von wenig nach viel:|ein Dutzend|zwei Dutzend|hundert|tausend'
      ],
      m: [
        'Wofür steht die Abkürzung „usw.“?|*und so weiter|unser schönes Wetter|und sofort wieder|um sieben Uhr',
        'Wie viele Tage hat ein Schaltjahr?|*366|365|364|367',
        'Welche römische Ziffer steht für 50?|*L|C|V|D',
        'Wie nennt man ein Wort mit gegenteiliger Bedeutung?|*Antonym|Synonym|Homonym|Akronym',
        'Wie viele Flächen hat ein Spielwürfel?|*6|8|4|12',
        'In welcher Stadt steht das Brandenburger Tor?|*Berlin|Potsdam|Hamburg|München',
        'Wie viele Grad hat ein rechter Winkel?|*90|45|180|60',
        'Was ist ein Anagramm?|*Ein Wort aus den umgestellten Buchstaben eines anderen Wortes|Ein Wort, das vorwärts und rückwärts gleich ist|Ein Wort mit gleicher Bedeutung|Ein Kurzwort aus Anfangsbuchstaben',
        '>Sortiere die Gewichtseinheiten von klein nach groß:|Milligramm|Gramm|Kilogramm|Tonne',
        '>Sortiere die Hochzeitstage der Reihe nach (zuerst der früheste):|Papierhochzeit|Silberne Hochzeit|Goldene Hochzeit|Diamantene Hochzeit',
        '#Wie viele Stunden hat eine Woche?|168|Stunden'
      ],
      s: [
        'Wie heißt die Angst vor engen Räumen?|*Klaustrophobie|Agoraphobie|Akrophobie|Arachnophobie',
        'Welche römische Ziffer steht für 1000?|*M|D|C|K',
        'Wie nennt man die Kunst des schönen Schreibens?|*Kalligrafie|Typografie|Orthografie|Lithografie',
        'In welcher Stadt hat die Europäische Zentralbank ihren Sitz?|*Frankfurt am Main|Brüssel|Straßburg|Luxemburg',
        'Wie nennt man ein Kurzwort aus Anfangsbuchstaben wie „NATO“?|*Akronym|Synonym|Pseudonym|Homonym',
        'Wie viele Kästchen hat ein normales Sudoku-Feld?|*81|64|72|100',
        'Was ist ein „Pseudonym“?|*Ein Deckname|Ein Fachbegriff|Ein Doppelname|Ein Familienwappen',
        'Wie viele Flächen hat ein Ikosaeder?|*20|12|8|24',
        '>Sortiere die Vorsilben von klein nach groß:|Milli|Kilo|Mega|Giga',
        '#Wie viele Sekunden hat ein Tag?|86400|Sekunden'
      ]
    },
    sport: {
      k: [
        'Womit schlägt man beim Tennis den Ball?|*Mit einem Schläger|Mit einem Stock|Mit den Füßen',
        'Was braucht man zum Skifahren?|*Skier|Rollschuhe|Ein Surfbrett',
        'Wo spielt man meistens Fußball?|*Auf einem Rasenplatz|Im Schwimmbad|Auf dem Eis',
        'Was macht der Torwart?|*Er hält die Bälle|Er pfeift das Spiel|Er verkauft Eintrittskarten',
        'Welche Sportart macht man im Wasser?|*Schwimmen|Reiten|Turnen',
        'Wer pfeift beim Fußball?|*Der Schiedsrichter|Der Trainer|Der Torwart',
        'Auf welchem Tier reitet man beim Reitsport?|*Auf einem Pferd|Auf einer Kuh|Auf einem Hund',
        'Was ist ein Purzelbaum?|*Eine Rolle über den Kopf|Ein Baum im Park|Ein Sprung ins Wasser',
        '>Sortiere die Medaillen vom 1. bis zum 3. Platz:|Gold|Silber|Bronze',
        '>Bringe den Start eines Wettlaufs in die richtige Reihenfolge:|Auf die Plätze|Fertig|Los|Ziel'
      ],
      l: [
        'Wie viele Spieler einer Basketballmannschaft stehen gleichzeitig auf dem Feld?|*5|6|7|4',
        'Welche Farbe hat die Karte für einen Platzverweis im Fußball?|*Rot|Gelb|Grün|Blau',
        'In welcher Sportart gibt es den „Touchdown“?|*American Football|Rugby|Baseball|Eishockey',
        'Welche Sportart treibt man in einer Loipe?|*Skilanglauf|Rodeln|Eiskunstlauf|Skispringen',
        'Wie heißt die Kampffläche beim Boxen?|*Ring|Tatami|Planche|Court',
        'Wie viele Sätze muss man beim Hallenvolleyball gewinnen, um das Spiel zu gewinnen?|*3|2|4|5',
        'Bei welchem Spiel wirft man kleine Pfeile auf eine runde Scheibe?|*Darts|Bowling|Curling|Boccia',
        'In welcher Sportart gibt es die Lagen Freistil, Brust und Rücken?|*Schwimmen|Rudern|Turnen|Fechten',
        '>Sortiere die Laufstrecken von kurz nach lang:|100-m-Lauf|400-m-Lauf|1500-m-Lauf|Marathon',
        '#Wie viele Minuten dauert ein Basketballspiel in der NBA (reine Spielzeit)?|48|Minuten'
      ],
      m: [
        'Wie viele Spieler einer Eishockeymannschaft stehen gleichzeitig auf dem Eis (mit Torwart)?|*6|5|7|11',
        'Wie lang ist die Schwimmstrecke beim Triathlon über die olympische Distanz?|*1,5 km|3,8 km|500 m|10 km',
        'Wie viele Punkte bekommt eine Mannschaft in der Fußball-Bundesliga für einen Sieg?|*3|2|1|4',
        'In welcher Sportart gibt es den „Fosbury-Flop“?|*Hochsprung|Weitsprung|Stabhochsprung|Turmspringen',
        'Wie viele Spieler einer Wasserballmannschaft sind gleichzeitig im Wasser (mit Torwart)?|*7|6|5|11',
        'Welches Land wurde 2014 Fußball-Weltmeister der Männer?|*Deutschland|Argentinien|Brasilien|Spanien',
        'Wo fanden die Olympischen Sommerspiele 2024 statt?|*Paris|Los Angeles|Tokio|London',
        'Wie heißt beim Tennis der Punktestand 40:40?|*Einstand|Vorteil|Tiebreak|Satzball',
        '>Sortiere diese Olympischen Sommerspiele zeitlich (zuerst die frühesten):|München|Sydney|Peking|Paris',
        '>Sortiere die Gürtelfarben im Judo vom Anfänger aufwärts:|Weiß|Gelb|Grün|Schwarz'
      ],
      s: [
        'Welche Disziplin gehört NICHT zum Zehnkampf der Männer?|*Hammerwurf|Stabhochsprung|Diskuswurf|110 m Hürden',
        'In welcher Stadt steht das Wembley-Stadion?|*London|Manchester|Liverpool|Birmingham',
        'Wie viele Punkte bringt ein Field Goal beim American Football?|*3|2|6|1',
        'Wie lange dauert eine Runde beim Profiboxen der Männer?|*3 Minuten|2 Minuten|5 Minuten|4 Minuten',
        'Wie heißt beim Golf der Schlag, mit dem man den Ball auf dem Grün ins Loch rollt?|*Putt|Drive|Chip|Slice',
        'Welches Land hat die meisten Fußball-WM-Titel der Männer?|*Brasilien|Deutschland|Italien|Argentinien',
        'Wie viele Pins stehen beim Bowling am Ende der Bahn?|*10|9|12|8',
        'In welcher Sportart wird der „Ryder Cup“ ausgetragen?|*Golf|Tennis|Segeln|Polo',
        '>Sortiere die Gewichtsklassen im Boxen von leicht nach schwer:|Fliegengewicht|Federgewicht|Mittelgewicht|Schwergewicht',
        '#Wie lang darf ein Fußballfeld bei Länderspielen höchstens sein (in Metern)?|110|m'
      ]
    },
    tv: {
      k: [
        'Was ist der Pumuckl?|*Ein Kobold|Ein Hund|Ein Pirat',
        'Wie heißt die Freundin von Micky Maus?|*Minnie|Daisy|Klarabella',
        'Was für ein Tier ist Donald Duck?|*Eine Ente|Ein Huhn|Eine Gans',
        'Welcher Hund aus „Paw Patrol“ ist der Polizeihund?|*Chase|Marshall|Rubble',
        'Welche Farbe hat der kleine Elefant aus „Die Sendung mit der Maus“?|*Blau|Grau|Rosa',
        'Was für ein Tier ist Bambi?|*Ein Reh|Ein Hase|Ein Fuchs',
        'Wie heißt der Bär, der Honig liebt und mit Ferkel befreundet ist?|*Winnie Puuh|Balu|Paddington',
        'Wer wird stark, wenn er Spinat isst?|*Popeye|Garfield|Pinocchio',
        'Wessen Nase wird länger, wenn er lügt?|*Pinocchio|Pumuckl|Peter Pan',
        '>Bringe das Märchen Rotkäppchen in die richtige Reihenfolge:|Rotkäppchen geht los zur Großmutter|Der Wolf spricht Rotkäppchen an|Der Wolf frisst die Großmutter|Der Jäger rettet beide'
      ],
      l: [
        'Wie heißt der dicke Kater, der Lasagne liebt?|*Garfield|Tom|Felix|Findus',
        'Wie heißt der Kater von Pettersson?|*Findus|Garfield|Tom|Mikesch',
        'Wie heißt die Katze, die immer die Maus Jerry jagt?|*Tom|Sylvester|Garfield|Felix',
        'In welcher Stadt lebt Spider-Man?|*New York|Chicago|Los Angeles|Gotham City',
        'Welcher Superheld wird grün, wenn er wütend wird?|*Hulk|Thor|Iron Man|Superman',
        'Wie heißt das Pferd von Pippi Langstrumpf?|*Kleiner Onkel|Herr Nilsson|Fury|Jolly Jumper',
        'Welcher Superheld wird „der Mann aus Stahl“ genannt?|*Superman|Batman|Iron Man|Captain America',
        'Welche Zeichentrickfigur ruft „Yabba-Dabba-Doo“?|*Fred Feuerstein|Homer Simpson|Scooby-Doo|Bugs Bunny',
        '>Sortiere die ersten „Harry Potter“-Bände in der richtigen Reihenfolge:|Der Stein der Weisen|Die Kammer des Schreckens|Der Gefangene von Askaban|Der Feuerkelch',
        '#Wie viele Zwerge leben im Märchen bei Schneewittchen?|7|Zwerge'
      ],
      m: [
        'Welcher Schauspieler spielte Iron Man in den Marvel-Filmen?|*Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo',
        'Von welchem Planeten stammt Superman?|*Krypton|Asgard|Vulkan|Tatooine',
        'Welche Stadt beschützt Batman?|*Gotham City|Metropolis|Springfield|Star City',
        'In welcher Serie gibt es den Physiker Sheldon Cooper?|*The Big Bang Theory|How I Met Your Mother|Friends|Two and a Half Men',
        'Wer ist der Kapitän der „Black Pearl“ in „Fluch der Karibik“?|*Jack Sparrow|Captain Hook|Davy Jones|Blackbeard',
        'Wie heißt die Hauptfigur in „Breaking Bad“?|*Walter White|Jesse Pinkman|Saul Goodman|Hank Schrader',
        'Was für ein Tier ist Pumbaa aus „Der König der Löwen“?|*Ein Warzenschwein|Ein Erdmännchen|Ein Nashorn|Ein Dachs',
        'In welchen Roboter verliebt sich WALL·E?|*EVE|R2-D2|Baymax|Bumblebee',
        '>Sortiere diese „Star Wars“-Filme nach ihrer Episoden-Nummer:|Die dunkle Bedrohung|Angriff der Klonkrieger|Die Rache der Sith|Eine neue Hoffnung',
        '#In welchem Jahr kam der erste „Star Wars“-Film ins Kino?|1977|'
      ],
      s: [
        'Wer spielte den Joker in „The Dark Knight“ (2008)?|*Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto',
        'Wer führte Regie bei „Pulp Fiction“?|*Quentin Tarantino|Martin Scorsese|Steven Spielberg|David Fincher',
        'Wie heißt das fiktive afrikanische Land in „Black Panther“?|*Wakanda|Zamunda|Genovia|Latveria',
        'Welcher Film gewann als erster nicht englischsprachiger Film den Oscar als bester Film?|*Parasite|Das Leben der Anderen|Roma|Die fabelhafte Welt der Amélie',
        'Wie heißt der Bordcomputer in „2001: Odyssee im Weltraum“?|*HAL 9000|Skynet|J.A.R.V.I.S.|Mother',
        'Wie heißt das Café, in dem sich die Freunde in „Friends“ treffen?|*Central Perk|MacLaren’s|Monk’s Café|The Peach Pit',
        'Welcher deutsche Komponist schrieb die Filmmusik zu „Der König der Löwen“ (1994)?|*Hans Zimmer|Klaus Doldinger|Harold Faltermeyer|Ennio Morricone',
        'Wer spielte in „Der Pate“ (1972) den Don Vito Corleone?|*Marlon Brando|Al Pacino|Robert De Niro|James Caan',
        '>Sortiere die James-Bond-Darsteller nach ihrem ersten Bond-Film (zuerst der früheste):|Sean Connery|Roger Moore|Pierce Brosnan|Daniel Craig',
        '#In welchem Jahr fand die erste Oscarverleihung statt?|1929|'
      ]
    },
    erde: {
      k: [
        'Was ist eine Insel?|*Land mit Wasser rundherum|Ein sehr hoher Berg|Ein großer Wald',
        'Wo leben Eisbären?|*In der Arktis|In der Wüste|Im Regenwald',
        'Was fällt im Winter oft vom Himmel?|*Schnee|Blätter|Sand',
        'Welche Farbe hat der Himmel bei schönem Wetter?|*Blau|Grün|Rot',
        'Was fließt in einem Fluss?|*Wasser|Sand|Milch',
        'Was leuchtet nachts am Himmel?|*Mond und Sterne|Die Sonne|Regenbögen',
        'Wie nennt man ein großes Wasser mit salzigem Wasser?|*Meer|Teich|Pfütze',
        'Was ist ganz oben auf hohen Bergen oft auch im Sommer?|*Schnee|Sand|Gras',
        '>Sortiere die Jahreszeiten, angefangen mit dem Frühling:|Frühling|Sommer|Herbst|Winter',
        '>Sortiere von klein nach groß:|Pfütze|Teich|See|Meer'
      ],
      l: [
        'Wie heißt die Hauptstadt von Italien?|*Rom|Mailand|Neapel|Venedig',
        'Wie heißt die Hauptstadt von Spanien?|*Madrid|Barcelona|Sevilla|Valencia',
        'Wie viele Kontinente gibt es nach der üblichen Zählung in Deutschland?|*7|5|6|8',
        'In welchem Bundesland liegt München?|*Bayern|Baden-Württemberg|Hessen|Sachsen',
        'An welche Meere grenzt Deutschland?|*Nordsee und Ostsee|Mittelmeer und Nordsee|Atlantik und Ostsee|Nur an die Nordsee',
        'Auf welchem Kontinent liegt Brasilien?|*Südamerika|Afrika|Nordamerika|Asien',
        'Welcher Fluss hat die längste Strecke auf deutschem Gebiet?|*Rhein|Elbe|Donau|Main',
        'Wie heißt die Hauptstadt von Österreich?|*Wien|Salzburg|Graz|Innsbruck',
        '>Sortiere die Kontinente nach Fläche, beginnend mit dem größten:|Asien|Afrika|Europa|Australien',
        '#Wie viele Einwohner hat Berlin ungefähr (in Millionen)?|3,8|Mio.'
      ],
      m: [
        'Welcher Fluss fließt durch Paris?|*Seine|Loire|Rhône|Garonne',
        'Wie heißt der höchste Berg Afrikas?|*Kilimandscharo|Mount Kenya|Atlas|Mont Blanc',
        'Welches Land hat die meisten Einwohner?|*Indien|China|USA|Indonesien',
        'In welchem Land liegt die Inkastadt Machu Picchu?|*Peru|Bolivien|Mexiko|Chile',
        'Wie heißt der höchste Berg der Alpen?|*Mont Blanc|Matterhorn|Großglockner|Zugspitze',
        'Wie nennt man eine Quelle, aus der regelmäßig heißes Wasser in die Höhe schießt?|*Geysir|Krater|Delta|Moräne',
        'Welche Stadt liegt auf zwei Kontinenten?|*Istanbul|Kairo|Athen|Moskau',
        'Wie heißt die Hauptstadt von Norwegen?|*Oslo|Bergen|Stockholm|Helsinki',
        '>Sortiere die Berge nach Höhe, beginnend mit dem höchsten:|Mount Everest|Mont Blanc|Zugspitze|Brocken',
        '>Sortiere die Flüsse nach Länge, beginnend mit dem längsten:|Nil|Donau|Rhein|Elbe',
        '#Wie lang ist der Äquator ungefähr (in km)?|40075|km'
      ],
      s: [
        'Wie heißt die Hauptstadt der Türkei?|*Ankara|Istanbul|Izmir|Antalya',
        'Welches ist der flächenmäßig größte See der Erde?|*Kaspisches Meer|Oberer See|Baikalsee|Victoriasee',
        'Welches ist der tiefste See der Erde?|*Baikalsee|Tanganjikasee|Kaspisches Meer|Bodensee',
        'Wie nennt man den Bereich, in dem eine Erdplatte unter eine andere abtaucht?|*Subduktionszone|Grabenbruch|Hotspot|Schelf',
        'Wie nennt man Gestein, das aus abgelagerten Schichten entstanden ist?|*Sedimentgestein|Magmatisches Gestein|Metamorphes Gestein|Tiefengestein',
        'Welches Land hat mit seinen Überseegebieten die meisten Zeitzonen?|*Frankreich|Russland|USA|China',
        'Wie heißt die Hauptstadt von Neuseeland?|*Wellington|Auckland|Christchurch|Queenstown',
        'In welchem Land liegt der größte Teil der Atacama-Wüste?|*Chile|Argentinien|Peru|Mexiko',
        '>Sortiere den Aufbau der Erde von außen nach innen:|Erdkruste|Erdmantel|Äußerer Erdkern|Innerer Erdkern',
        '>Sortiere die Erdzeitalter vom ältesten zum jüngsten:|Kambrium|Jura|Kreide|Quartär',
        '#Wie tief ist der Marianengraben ungefähr (in Metern)?|11000|m'
      ]
    },
    bio: {
      k: [
        'Welches Tier bellt?|*Der Hund|Die Katze|Das Schaf',
        'Wie viele Beine hat ein Hund?|*4|2|6',
        'Welches Tier hat einen Rüssel?|*Elefant|Giraffe|Nilpferd',
        'Was machen Bienen aus dem Nektar der Blüten?|*Honig|Milch|Marmelade',
        'Welches Tier hat Stacheln auf dem Rücken?|*Igel|Hase|Maus',
        'Wie nennt man ein Kuhbaby?|*Kalb|Fohlen|Ferkel',
        'Welche Farbe haben die meisten Blätter im Sommer?|*Grün|Blau|Lila',
        'Welches Tier trägt sein Haus auf dem Rücken?|*Schnecke|Hund|Ente',
        '>Bringe in die richtige Reihenfolge, wie ein Frosch entsteht:|Laich (Eier)|Kaulquappe|Frosch',
        '>Bringe in die richtige Reihenfolge, wie eine Pflanze wächst:|Samen|Keimling|Blühende Pflanze'
      ],
      l: [
        'Welches Tier wird „König der Tiere“ genannt?|*Löwe|Tiger|Elefant|Bär',
        'Wie nennt man ein Hundebaby?|*Welpe|Fohlen|Kitz|Ferkel',
        'Welches Tier kann seine Hautfarbe wechseln?|*Chamäleon|Leguan|Salamander|Gecko',
        'Wie viele Arme hat ein Krake (Oktopus)?|*8|6|10|12',
        'Was fressen Koalas fast ausschließlich?|*Eukalyptusblätter|Bambus|Insekten|Fisch',
        'An welchem Baum wachsen Eicheln?|*Eiche|Buche|Tanne|Birke',
        'Welches dieser Tiere ist ein Reptil?|*Schildkröte|Frosch|Salamander|Delfin',
        'Wie nennt man ein Rehbaby?|*Kitz|Kalb|Welpe|Lamm',
        '>Sortiere die Tiere nach Größe, beginnend mit dem größten:|Blauwal|Elefant|Pferd|Hund',
        '#Wie alt kann eine Riesenschildkröte ungefähr werden (in Jahren)?|150|Jahre'
      ],
      m: [
        'Wie nennt man Tiere, die Pflanzen und Fleisch fressen?|*Allesfresser|Pflanzenfresser|Fleischfresser|Aasfresser',
        'Welches dieser Tiere gehört zu den Amphibien?|*Frosch|Eidechse|Schlange|Schildkröte',
        'Wie heißt der Vorgang, bei dem Pflanzen mit Licht Zucker herstellen?|*Fotosynthese|Atmung|Verdunstung|Gärung',
        'Welches ist der größte Fisch der Welt?|*Walhai|Weißer Hai|Blauwal|Mondfisch',
        'Wie nennt man den Winterzustand von Reptilien und Amphibien?|*Winterstarre|Winterruhe|Mauser|Brunft',
        'Wie viele Flügel hat eine Honigbiene?|*4|2|6|8',
        'Welcher Vogel kann auch rückwärts fliegen?|*Kolibri|Spatz|Adler|Specht',
        'Wie nennt man die Lehre von den Pflanzen?|*Botanik|Zoologie|Geologie|Ökologie',
        '>Sortiere die Lebensstadien eines Schmetterlings:|Ei|Raupe|Puppe|Schmetterling',
        '>Sortiere nach Höchstgeschwindigkeit, beginnend mit dem schnellsten:|Wanderfalke im Sturzflug|Gepard|Pferd|Mensch',
        '#Wie viele Zähne hat ein erwachsener Hund?|42|Zähne'
      ],
      s: [
        'Wie heißt die Wissenschaft von den Insekten?|*Entomologie|Ethologie|Etymologie|Ornithologie',
        'Welches Tier hat das schwerste Gehirn?|*Pottwal|Blauwal|Elefant|Mensch',
        'Wie nennt man Tiere, deren Körpertemperatur sich der Umgebung anpasst?|*Wechselwarme Tiere|Gleichwarme Tiere|Säugetiere|Vögel',
        'Woraus sind Proteine (Eiweiße) aufgebaut?|*Aus Aminosäuren|Aus Fettsäuren|Aus Traubenzucker|Aus Mineralien',
        'Wie viele Kammern hat das Herz eines Fisches?|*2|3|4|1',
        'Welche dieser Pflanzen fängt und verdaut Insekten?|*Venusfliegenfalle|Brennnessel|Löwenzahn|Kaktus',
        'Wie heißt die Zellteilung, bei der Keimzellen entstehen?|*Meiose|Mitose|Osmose|Symbiose',
        'Was ist eine Symbiose?|*Ein Zusammenleben zum gegenseitigen Nutzen|Ein Kampf um Nahrung|Eine Pflanzenkrankheit|Die Paarungszeit',
        '>Sortiere die Ebenen des Lebens von klein nach groß:|Zelle|Gewebe|Organ|Organismus',
        '>Sortiere die Stufen der biologischen Einteilung von groß nach klein:|Reich|Klasse|Gattung|Art',
        '#Wie viele Halswirbel hat eine Giraffe?|7|Wirbel'
      ]
    },
    tech: {
      k: [
        'Was braucht eine Taschenlampe, um zu leuchten?|*Batterien|Wasser|Sand',
        'Womit macht man Fotos?|*Mit einer Kamera|Mit einem Löffel|Mit einem Ball',
        'Womit lenkt man ein Auto?|*Mit dem Lenkrad|Mit dem Propeller|Mit den Flügeln',
        'Wohin fliegt eine Rakete?|*Ins Weltall|Unter die Erde|Ins Meer',
        'Womit kann man kleine Dinge vergrößert anschauen?|*Mit einer Lupe|Mit einem Kamm|Mit einer Gabel',
        'Was dreht sich bei einem Windrad im Wind?|*Die Flügel|Der Turm|Das Fundament',
        'Was leuchtet in einer Lampe?|*Die Glühbirne|Der Stecker|Das Kabel',
        'Wo starten und landen Flugzeuge?|*Auf dem Flughafen|Im Bahnhof|Im Hafen',
        '>Sortiere die Fahrzeuge von langsam nach schnell:|Fahrrad|Auto|Flugzeug|Rakete',
        '>Was gab es zuerst? Sortiere vom Ältesten zum Neuesten:|Pferdekutsche|Dampflokomotive|Flugzeug|Raumschiff'
      ],
      l: [
        'Welcher Planet wird „der Rote Planet“ genannt?|*Mars|Venus|Jupiter|Saturn',
        'Welcher Planet hat die auffälligsten Ringe?|*Saturn|Mars|Merkur|Venus',
        'Was schützt ein Haus vor Blitzeinschlag?|*Ein Blitzableiter|Eine Antenne|Ein Schornstein|Eine Dachrinne',
        'Wer brachte 1879 eine praktisch nutzbare Glühbirne heraus?|*Thomas Edison|Albert Einstein|Isaac Newton|Carl Benz',
        'Was ist ein Akku?|*Ein wiederaufladbarer Energiespeicher|Ein Lautsprecher|Ein Mikrofon|Ein Bildschirm',
        'In welcher Einheit gibt man die Leistung eines Elektrogeräts an?|*Watt|Liter|Meter|Gramm',
        'Was ist WLAN?|*Ein kabelloses Funknetz, z. B. für das Internet|Ein Wasserleitungsnetz|Ein Fernsehsender|Ein Computervirus',
        'Wie heißt die Kraft, die alles zur Erde fallen lässt?|*Schwerkraft|Fliehkraft|Magnetkraft|Reibung',
        '>Sortiere die Planeten nach ihrem Abstand zur Sonne, beginnend mit dem nächsten:|Merkur|Venus|Erde|Mars',
        '#Wie viele Minuten braucht das Sonnenlicht ungefähr bis zur Erde?|8|Minuten'
      ],
      m: [
        'Wie nennt man die kleinsten Bausteine eines chemischen Elements?|*Atome|Moleküle|Zellen|Kristalle',
        'Welches chemische Zeichen hat Sauerstoff?|*O|S|Ox|Sa',
        'Wer beschrieb als Erster das Gesetz der allgemeinen Schwerkraft (Gravitation)?|*Isaac Newton|Galileo Galilei|Nikolaus Kopernikus|Johannes Kepler',
        'In welcher Einheit misst man den elektrischen Widerstand?|*Ohm|Ampere|Volt|Watt',
        'Wofür steht die Abkürzung „USB“?|*Universal Serial Bus|United System Board|Universal Speed Box|User Service Base',
        'Welches Metall steckt wegen seiner guten Leitfähigkeit in den meisten Stromkabeln?|*Kupfer|Blei|Zinn|Eisen',
        'Wie heißt der größte Mond des Saturn?|*Titan|Europa|Ganymed|Phobos',
        'Wie heißt die Galaxie, zu der unser Sonnensystem gehört?|*Milchstraße|Andromeda|Sombrero|Großer Wagen',
        '>Sortiere die Datenmengen von klein nach groß:|Byte|Kilobyte|Megabyte|Gigabyte',
        '>Sortiere die Erfindungen zeitlich (zuerst die älteste):|Buchdruck mit beweglichen Lettern|Dampfmaschine|Telefon|Internet',
        '#In welchem Jahr wurde das erste iPhone vorgestellt?|2007|'
      ],
      s: [
        'Welches Element hat das chemische Symbol „Na“?|*Natrium|Neon|Nickel|Stickstoff',
        'Was beschreibt das Ohmsche Gesetz?|*Den Zusammenhang von Spannung, Stromstärke und Widerstand|Die Lichtgeschwindigkeit|Die Schwerkraft|Den Druck in Flüssigkeiten',
        'Wie heißt das unserer Sonne nächstgelegene Sternsystem?|*Alpha Centauri|Sirius|Andromeda|Polarstern',
        'Welche Programmiersprache ist nach einer britischen Komikergruppe benannt?|*Python|Java|Ruby|Perl',
        'Wie viele chemische Elemente sind im Periodensystem bisher offiziell benannt?|*118|92|108|126',
        'Welches Teilchen ist negativ elektrisch geladen?|*Elektron|Proton|Neutron|Photon',
        'Wer gilt als erste Programmiererin der Geschichte?|*Ada Lovelace|Grace Hopper|Marie Curie|Hedy Lamarr',
        'Wie hieß der erste funktionsfähige programmgesteuerte Rechner von Konrad Zuse (1941)?|*Z3|Z1|ENIAC|Mark I',
        '>Sortiere nach Wellenlänge, beginnend mit der längsten:|Radiowellen|Mikrowellen|Sichtbares Licht|Röntgenstrahlung',
        '>Sortiere nach Masse, beginnend mit dem leichtesten:|Elektron|Proton|Heliumkern|Kohlenstoffatom',
        '#Wie viele Tage braucht der Mars für eine Runde um die Sonne (gerundet)?|687|Tage'
      ]
    },
    ges: {
      k: [
        'Womit sehen wir?|*Mit den Augen|Mit den Ohren|Mit der Nase',
        'Womit schmecken wir?|*Mit der Zunge|Mit den Haaren|Mit den Füßen',
        'Was tut man am besten, wenn man sehr müde ist?|*Schlafen|Süßigkeiten essen|Fernsehen',
        'Was zieht man im Winter an, damit man nicht friert?|*Eine warme Jacke|Eine Badehose|Sandalen',
        'Wohin niest man am besten?|*In die Armbeuge|Anderen ins Gesicht|Auf das Essen',
        'Wie viele Augen hat ein Mensch?|*2|1|3',
        'Was putzt man mit einer Zahnbürste?|*Die Zähne|Die Schuhe|Die Ohren',
        'Wo ist unser Gehirn?|*Im Kopf|Im Bauch|Im Fuß',
        '>Bringe das Händewaschen in die richtige Reihenfolge:|Hände nass machen|Einseifen|Abspülen|Abtrocknen',
        '>Sortiere vom Jüngsten zum Ältesten:|Baby|Kleinkind|Schulkind|Erwachsener'
      ],
      l: [
        'Wie viele Zähne hat ein Erwachsener ohne Weisheitszähne?|*28|32|20|24',
        'Welche Organe reinigen das Blut und bilden Urin?|*Die Nieren|Die Lungen|Das Herz|Der Magen',
        'Wie heißt der lange Knochenstab in unserem Rücken?|*Wirbelsäule|Becken|Brustbein|Rippe',
        'Wie viele Stunden Schlaf brauchen Erwachsene ungefähr pro Nacht?|*7 bis 9|3 bis 4|11 bis 12|5',
        'Welches dieser Lebensmittel enthält besonders viel Eiweiß?|*Linsen|Gurke|Apfel|Salatblätter',
        'Wo im Körper liegt die Lunge?|*Im Brustkorb|Im Bauch|Im Kopf|Im Hals',
        'Wie heißt der Knochen, der das Gehirn schützt?|*Schädel|Becken|Schlüsselbein|Brustbein',
        'Was ist bei einem Sonnenbrand passiert?|*Die Haut wurde durch UV-Strahlen geschädigt|Die Haut ist zu kalt geworden|Man hat zu viel getrunken|Man hat zu wenig gegessen',
        '>Sortiere die Lebensphasen in der richtigen Reihenfolge:|Säugling|Kind|Jugendlicher|Erwachsener|Senior',
        '#Wie viele Liter Luft atmet ein Erwachsener in Ruhe ungefähr pro Minute?|7|Liter'
      ],
      m: [
        'Welcher ist der größte Muskel des Menschen?|*Der große Gesäßmuskel|Der Bizeps|Der Herzmuskel|Der Wadenmuskel',
        'Welches Organ ist die größte Drüse des Körpers und entgiftet das Blut?|*Die Leber|Die Milz|Die Niere|Die Schilddrüse',
        'Wie heißen die feinsten Blutgefäße?|*Kapillaren|Arterien|Venen|Aorten',
        'Wofür ist die Schilddrüse vor allem zuständig?|*Sie bildet Hormone für den Stoffwechsel|Sie filtert das Blut|Sie verdaut Fett|Sie bildet Knochen',
        'Wie viele Wirbel hat die Halswirbelsäule des Menschen?|*7|5|12|9',
        'Welcher Blutdruckwert gilt bei Erwachsenen ungefähr als normal?|*120 zu 80|180 zu 120|90 zu 30|200 zu 100',
        'Von welchem Vitamin ist in Karotten besonders viel als Vorstufe enthalten?|*Vitamin A|Vitamin C|Vitamin D|Vitamin B12',
        'Welches Hormon schüttet der Körper bei Schreck und Gefahr aus?|*Adrenalin|Insulin|Melatonin|Östrogen',
        '>Sortiere den Weg der Nahrung durch den Körper:|Mund|Speiseröhre|Magen|Dünndarm|Dickdarm',
        '>Sortiere den Weg der Atemluft in den Körper:|Nase|Luftröhre|Bronchien|Lungenbläschen',
        '#Wie viele Liter Blut pumpt das Herz in Ruhe ungefähr pro Minute?|5|Liter'
      ],
      s: [
        'Wie heißt das medizinische Fachgebiet für das Herz?|*Kardiologie|Neurologie|Dermatologie|Onkologie',
        'Wie lautet der Fachbegriff für Kurzsichtigkeit?|*Myopie|Hyperopie|Presbyopie|Astigmatismus',
        'Wo werden die roten Blutkörperchen beim Erwachsenen hauptsächlich gebildet?|*Im Knochenmark|In der Leber|In der Milz|Im Herzen',
        'Wie heißen die Nervenzellen, die Signale weiterleiten?|*Neuronen|Erythrozyten|Leukozyten|Thrombozyten',
        'Welche Blutzellen sind vor allem für die Blutgerinnung wichtig?|*Blutplättchen (Thrombozyten)|Rote Blutkörperchen|Weiße Blutkörperchen|Plasmazellen',
        'Was ist die Hauptaufgabe der weißen Blutkörperchen?|*Krankheitserreger abwehren|Sauerstoff transportieren|Hormone bilden|Fett verdauen',
        'Wie heißt der längste und dickste Nerv des Menschen?|*Ischiasnerv|Sehnerv|Vagusnerv|Gesichtsnerv',
        'Wer entwickelte Ende des 18. Jahrhunderts die erste Impfung gegen Pocken?|*Edward Jenner|Louis Pasteur|Robert Koch|Paul Ehrlich',
        '>Sortiere die Blutgefäße in Flussrichtung, beginnend am Herzen:|Aorta|Arterien|Kapillaren|Venen',
        '>Sortiere die Schichten der Haut von außen nach innen:|Oberhaut|Lederhaut|Unterhaut',
        '#Wie viele Liter Luft passen ungefähr in die Lunge eines Erwachsenen (Totalkapazität)?|6|Liter'
      ]
    },
    gesch: {
      k: [
        'Wer wohnte früher in einem Schloss?|*Könige und Königinnen|Bauern|Piraten',
        'Worüber kochten die Menschen in der Steinzeit?|*Über dem Feuer|Auf dem Elektroherd|In der Mikrowelle',
        'Womit kämpften Ritter?|*Mit Schwertern|Mit Handys|Mit Fahrrädern',
        'Was hatten Burgen oft rundherum zum Schutz?|*Einen Wassergraben|Einen Spielplatz|Einen Parkplatz',
        'Wo wohnten die Menschen in der Steinzeit oft?|*In Höhlen|In Hochhäusern|In Wohnwagen',
        'Womit fuhren die Wikinger über das Meer?|*Mit Schiffen|Mit Autos|Mit Zügen',
        'Was malten die Steinzeitmenschen an Höhlenwände?|*Tiere|Autos|Flugzeuge',
        'Was ist ein Fossil?|*Ein versteinerter Rest von einem Lebewesen|Ein Spielzeug|Eine Gartenblume',
        '>Sortiere vom Ältesten zum Neuesten:|Dinosaurier|Steinzeitmenschen|Ritter|Autos',
        '>Was gab es zuerst? Sortiere vom Ältesten zum Neuesten:|Kerze|Glühbirne|Handy'
      ],
      l: [
        'Wer war Julius Caesar?|*Ein römischer Feldherr und Staatsmann|Ein griechischer Philosoph|Ein ägyptischer Pharao|Ein Wikingerkönig',
        'Für welche Weltausstellung wurde der Eiffelturm 1889 gebaut?|*Für die Weltausstellung in Paris|Für die Olympischen Spiele|Für eine Königskrönung|Als Fernsehturm',
        'Welches Volk erbaute die Stadt Machu Picchu?|*Die Inka|Die Azteken|Die Maya|Die Römer',
        'Welches riesige Bauwerk schützte das alte China vor Angreifern aus dem Norden?|*Die Chinesische Mauer|Die Verbotene Stadt|Der Limes|Der Hadrianswall',
        'Welche Königin regierte das Vereinigte Königreich von 1952 bis 2022?|*Elisabeth II.|Victoria|Anne|Maria',
        'Wer war Napoleon Bonaparte?|*Ein französischer Kaiser|Ein italienischer Maler|Ein spanischer Seefahrer|Ein deutscher König',
        'In welchem Jahr endete der Zweite Weltkrieg in Europa?|*1945|1944|1949|1939',
        'Wer war Mozart?|*Ein Komponist|Ein Maler|Ein Kaiser|Ein Entdecker',
        '>Sortiere zeitlich (zuerst das Früheste):|Bau der Pyramiden von Gizeh|Gründung Roms|Kolumbus erreicht Amerika|Mondlandung',
        '#In welchem Jahr sank die Titanic?|1912|'
      ],
      m: [
        'Wer war der erste Bundespräsident der Bundesrepublik Deutschland?|*Theodor Heuss|Konrad Adenauer|Heinrich Lübke|Richard von Weizsäcker',
        'In welcher Stadt wurde US-Präsident John F. Kennedy 1963 ermordet?|*Dallas|New York|Washington|Chicago',
        'Wie hieß das Reich, dessen Hauptstadt bis 1453 Konstantinopel war?|*Byzantinisches Reich|Römische Republik|Persisches Reich|Mongolisches Reich',
        'Welche Revolution begann 1789?|*Die Französische Revolution|Die Industrielle Revolution|Die Russische Revolution|Die Amerikanische Revolution',
        'Wer führte die indische Unabhängigkeitsbewegung mit gewaltlosem Widerstand an?|*Mahatma Gandhi|Nelson Mandela|Martin Luther King|Dalai Lama',
        'Wer hielt 1963 die berühmte Rede „I have a dream“?|*Martin Luther King|John F. Kennedy|Malcolm X|Barack Obama',
        'Welche Maschine, von James Watt entscheidend verbessert, trieb die Industrielle Revolution an?|*Die Dampfmaschine|Das Telefon|Der Verbrennungsmotor|Die Glühbirne',
        'Welches Volk gründete die Stadt Tenochtitlan, das heutige Mexiko-Stadt?|*Die Azteken|Die Inka|Die Maya|Die Olmeken',
        '>Sortiere die Epochen zeitlich:|Antike|Mittelalter|Renaissance|Industrialisierung',
        '>Sortiere diese Bundeskanzler nach ihrer Amtszeit (zuerst der früheste):|Konrad Adenauer|Willy Brandt|Helmut Kohl|Angela Merkel',
        '#In welchem Jahr wurde Nelson Mandela Präsident Südafrikas?|1994|'
      ],
      s: [
        'Welcher Vertrag regelte 1919 den Frieden zwischen den Siegermächten und Deutschland?|*Versailler Vertrag|Westfälischer Friede|Wiener Kongress|Vertrag von Locarno',
        'Wer war der letzte deutsche Kaiser?|*Wilhelm II.|Wilhelm I.|Friedrich III.|Otto I.',
        'Wer leitete die erste Weltumsegelung (1519–1522), auch wenn er sie selbst nicht überlebte?|*Ferdinand Magellan|Vasco da Gama|James Cook|Francis Drake',
        'In welchem Jahr wurden die Römischen Verträge zur Gründung der EWG unterzeichnet?|*1957|1949|1965|1972',
        'Unter welcher Dynastie wurde in Peking die Verbotene Stadt erbaut?|*Ming|Qing|Han|Tang',
        'Welcher französische König wurde „Sonnenkönig“ genannt?|*Ludwig XIV.|Ludwig XVI.|Karl der Große|Heinrich IV.',
        'In welcher Stadt berieten die Siegermächte im Sommer 1945 über die Zukunft Deutschlands?|*Potsdam|Jalta|Teheran|München',
        'Wer war der Hauptverfasser der Unabhängigkeitserklärung der USA (1776)?|*Thomas Jefferson|George Washington|Benjamin Franklin|Abraham Lincoln',
        '>Sortiere die Ereignisse zeitlich:|Westfälischer Friede|Französische Revolution|Gründung des Deutschen Kaiserreichs|Gründung der Bundesrepublik',
        '>Sortiere die Herrscher zeitlich:|Augustus|Karl der Große|Friedrich der Große|Wilhelm II.',
        '#Um welches Jahr erfand Johannes Gutenberg den Buchdruck mit beweglichen Lettern?|1450|'
      ]
    },
    musik: {
      k: [
        'Welches Instrument hat Saiten, an denen man zupft?|*Gitarre|Trompete|Trommel',
        'In welches Instrument bläst man und drückt dabei Ventile?|*Trompete|Geige|Klavier',
        'Wie geht das Lied weiter: „Alle Vögel sind …“?|*schon da|im Nest|sehr laut',
        'Welches Instrument klingt, wenn man es schüttelt?|*Rassel|Flöte|Klavier',
        'Wie heißt die Person, die vor einem Orchester steht und den Takt angibt?|*Dirigent|Kapitän|Trainer',
        'Welches Lied singt man Kindern zum Einschlafen?|*Ein Schlaflied|Ein Fußballlied|Ein Marschlied',
        'Wie geht das Lied weiter: „Bruder Jakob, Bruder Jakob, schläfst du …“?|*noch|schon|gern',
        'Womit hört man Musik?|*Mit den Ohren|Mit den Augen|Mit der Nase',
        '>Sortiere von leise nach laut:|Flüstern|Sprechen|Rufen|Schreien',
        '>Sortiere die Instrumente nach Größe, beginnend mit dem kleinsten:|Blockflöte|Geige|Gitarre|Kontrabass'
      ],
      l: [
        'Wie viele Musiker spielen in einem Duo?|*2|3|4|1',
        'Wer sang den Hit „Thriller“?|*Michael Jackson|Prince|Elvis Presley|Madonna',
        'Wie nennt man eine große Gruppe von Sängerinnen und Sängern?|*Chor|Orchester|Band|Kapelle',
        'Welche Band sang „Yellow Submarine“?|*The Beatles|The Rolling Stones|Queen|ABBA',
        'Wie schreibt man Musik auf Papier auf?|*Mit Noten|Mit Zahlen|Mit Bildern|Mit Pfeilen',
        'Welches große Saiteninstrument wird mit den Fingern gezupft und steht oft im Orchester?|*Harfe|Cello|Posaune|Pauke',
        'Welcher Notenschlüssel wird meist für hohe Töne benutzt?|*Violinschlüssel|Bassschlüssel|Altschlüssel|Tenorschlüssel',
        'Welches Instrument spielt man mit zwei Stöcken und Fußmaschine in einer Band?|*Schlagzeug|Keyboard|Bassgitarre|Saxofon',
        '>Sortiere die Notenwerte von lang nach kurz:|Ganze Note|Halbe Note|Viertelnote|Achtelnote',
        '#Wie viele Saiten hat eine Geige?|4|Saiten'
      ],
      m: [
        'Wer sang „Like a Virgin“?|*Madonna|Cher|Whitney Houston|Tina Turner',
        'Aus welcher Stadt kamen die Beatles?|*Liverpool|London|Manchester|Birmingham',
        'Welcher Rockmusiker wird „The Boss“ genannt?|*Bruce Springsteen|Bob Dylan|Elton John|Mick Jagger',
        'Wofür steht die Abkürzung „ESC“ in der Musik?|*Eurovision Song Contest|European Sound Concert|Electronic Song Club|Euro Star Contest',
        'Welches Streichinstrument spielt man im Sitzen zwischen den Knien?|*Cello|Geige|Bratsche|Harfe',
        'Mit welcher Sängerin gewann Deutschland 2010 den Eurovision Song Contest?|*Lena|Nicole|Helene Fischer|Nena',
        'Wie viele Halbtonschritte umfasst eine Oktave?|*12|8|7|10',
        'Was bedeutet die Tempoangabe „Adagio“?|*Langsam|Sehr schnell|Laut|Abgehackt',
        '>Sortiere die Stimmlagen von hoch nach tief:|Sopran|Alt|Tenor|Bass',
        '>Sortiere die Komponisten nach ihrem Geburtsjahr:|Johann Sebastian Bach|Wolfgang Amadeus Mozart|Ludwig van Beethoven|Richard Wagner',
        '#In welchem Jahr gewann ABBA mit „Waterloo“ den Eurovision Song Contest?|1974|'
      ],
      s: [
        'Wer komponierte die Oper „Carmen“?|*Georges Bizet|Giuseppe Verdi|Giacomo Puccini|Jacques Offenbach',
        'Wer komponierte die Oper „La Traviata“?|*Giuseppe Verdi|Giacomo Puccini|Gioachino Rossini|Richard Wagner',
        'Welcher Komponist schrieb den „Boléro“?|*Maurice Ravel|Claude Debussy|Erik Satie|Camille Saint-Saëns',
        'Wie nennt man einen Akkord aus Grundton, Terz und Quinte?|*Dreiklang|Intervall|Kadenz|Oktave',
        'Was bedeutet „a cappella“?|*Gesang ohne Instrumentalbegleitung|Sehr schnell spielen|Mit Dämpfer spielen|Nur in der Kirche',
        'Wer war Sänger und Gitarrist der Band Nirvana?|*Kurt Cobain|Eddie Vedder|Chris Cornell|Dave Grohl',
        'Wer komponierte „Die Moldau“?|*Bedřich Smetana|Antonín Dvořák|Leoš Janáček|Franz Liszt',
        'Wie viele Vorzeichen hat die Tonart D-Dur?|*2 Kreuze|1 Kreuz|3 Kreuze|2 b',
        '>Sortiere die Epochen der Musikgeschichte zeitlich:|Barock|Klassik|Romantik|Moderne',
        '>Sortiere die Tempobezeichnungen von langsam nach schnell:|Largo|Andante|Allegro|Presto',
        '#Aus wie vielen Opern besteht Wagners „Ring des Nibelungen“?|4|Opern'
      ]
    },
    essen: {
      k: [
        'Welche Farbe hat eine Gurke?|*Grün|Rot|Blau',
        'Was legen Hühner?|*Eier|Nüsse|Kartoffeln',
        'Woraus backt man Brot?|*Aus Mehl|Aus Sand|Aus Zucker',
        'Welche kleine rote Frucht wächst im Sommer auf dem Feld?|*Erdbeere|Banane|Kiwi',
        'Was isst man meistens mit einem Löffel?|*Suppe|Pizza|Brezel',
        'Welche Farbe hat eine reife Tomate?|*Rot|Blau|Lila',
        'Was trinken Babys?|*Milch|Kaffee|Cola',
        'Was schmeckt süß?|*Honig|Zitrone|Salz',
        '>Sortiere die Mahlzeiten des Tages:|Frühstück|Mittagessen|Abendessen',
        '>Bringe in die richtige Reihenfolge, wie man ein Butterbrot macht:|Brot abschneiden|Butter daraufstreichen|Belag darauflegen|Reinbeißen'
      ],
      l: [
        'Aus welchem Land kommen Tacos?|*Mexiko|Spanien|Brasilien|Italien',
        'Was ist Parmesan?|*Ein italienischer Hartkäse|Eine Wurst|Ein Gewürz|Ein Brot',
        'Was macht man aus Weintrauben?|*Wein und Rosinen|Bier|Apfelmus|Senf',
        'Welches Gewürz färbt Currypulver gelb?|*Kurkuma|Paprika|Zimt|Pfeffer',
        'Welche Frucht nennt man auch Apfelsine?|*Orange|Mandarine|Grapefruit|Zitrone',
        'Woraus wird Ketchup hauptsächlich gemacht?|*Aus Tomaten|Aus Paprika|Aus Kürbis|Aus Karotten',
        'Was ist eine Brezel?|*Ein Laugengebäck|Ein Kuchen|Eine Wurst|Ein Käse',
        'Woraus wird Bier hauptsächlich gebraut?|*Aus Malz, Hopfen und Wasser|Aus Trauben|Aus Äpfeln|Aus Kartoffeln',
        '>Sortiere den Weg vom Korn zum Brot:|Getreide ernten|Mehl mahlen|Teig kneten|Brot backen',
        '#Wie viele Eier legt ein Legehuhn ungefähr pro Jahr?|300|Eier'
      ],
      m: [
        'Was ist Tiramisu?|*Eine italienische Süßspeise mit Kaffee|Eine Nudelsorte|Eine Wurst|Ein Käse',
        'Wie heißt die griechische Soße aus Joghurt, Gurke und Knoblauch?|*Tzatziki|Hummus|Aioli|Salsa',
        'Aus welcher Region stammt Couscous ursprünglich?|*Nordafrika|Indien|China|Mexiko',
        'Aus welcher Pflanze wird Vanille gewonnen?|*Aus einer Orchidee|Aus einem Baum|Aus einer Rübe|Aus einem Pilz',
        'Was ist Wasabi?|*Eine scharfe grüne Würzpaste|Ein Fisch|Eine Reissorte|Ein Getränk',
        'Welche Nudeln sehen aus wie kleine Schleifen?|*Farfalle|Penne|Fusilli|Rigatoni',
        'Wie heißt die kalte spanische Gemüsesuppe?|*Gazpacho|Paella|Tapas|Churros',
        'Welches Land erzeugt den meisten Kaffee der Welt?|*Brasilien|Kolumbien|Äthiopien|Vietnam',
        '>Sortiere die Garstufen eines Steaks von fast roh bis ganz durch:|Rare|Medium rare|Medium|Well done',
        '>Sortiere die Gänge eines klassischen Menüs:|Vorspeise|Suppe|Hauptgang|Dessert',
        '#Wie viel Prozent Wasser enthält eine Gurke ungefähr?|95|%'
      ],
      s: [
        'Woraus wird Tequila hergestellt?|*Aus Agaven|Aus Kakteen|Aus Zuckerrohr|Aus Mais',
        'Was ist „Ghee“?|*Geklärte Butter|Ein Linsengericht|Ein Fladenbrot|Ein Gewürztee',
        'Aus welchem Land muss echter Feta-Käse (geschützte Bezeichnung) stammen?|*Griechenland|Türkei|Bulgarien|Zypern',
        'Wie heißt der Vorgang, bei dem Hefe Zucker in Alkohol umwandelt?|*Gärung|Karamellisierung|Emulgieren|Pasteurisieren',
        'Was bedeutet „al dente“?|*Bissfest gegart|Sehr weich gekocht|Roh|Kalt serviert',
        'Was sind die Hauptzutaten einer Sauce Hollandaise?|*Eigelb und Butter|Tomaten und Basilikum|Sahne und Pilze|Senf und Essig',
        'Wie heißt roher, in Scheiben geschnittener Fisch in Japan, der ohne Reis serviert wird?|*Sashimi|Tempura|Maki|Teriyaki',
        'Aus welchem Getreide wird schottischer Single-Malt-Whisky gemacht?|*Gerste|Mais|Roggen|Reis',
        '>Sortiere nach Schärfe, beginnend mit der mildesten:|Gemüsepaprika|Jalapeño|Habanero|Carolina Reaper',
        '>Sortiere nach Alkoholgehalt, beginnend mit dem niedrigsten:|Bier|Wein|Likör|Wodka',
        '#Auf wie viel Grad Celsius wird Milch beim Pasteurisieren meist kurz erhitzt?|72|°C'
      ]
    },
    engl: {
      k: [
        'Was heißt „Ball“ auf Englisch?|*ball|bell|bowl',
        'Was bedeutet „blue“ auf Deutsch?|*Blau|Braun|Schwarz',
        'Was heißt „Baum“ auf Englisch?|*tree|three|bee',
        'Was bedeutet „bird“ auf Deutsch?|*Vogel|Bär|Brot',
        'Was heißt „Milch“ auf Englisch?|*milk|meal|mild',
        'Was bedeutet „big“ auf Deutsch?|*groß|klein|schnell',
        'Was heißt „Auto“ auf Englisch?|*car|cat|cow',
        'Was bedeutet „cake“ auf Deutsch?|*Kuchen|Käse|Kekse',
        '>Sortiere die englischen Zahlen von klein nach groß:|one|four|seven|ten',
        '>Sortiere die englischen Wochentage der Reihe nach:|Monday|Tuesday|Wednesday|Thursday'
      ],
      l: [
        'Was heißt „Fenster“ auf Englisch?|*window|wind|winter|door',
        'Was bedeutet „to run“ auf Deutsch?|*rennen|ruhen|regnen|reiten',
        'Was heißt „Wolke“ auf Englisch?|*cloud|clown|clock|cold',
        'Was bedeutet „hungry“ auf Deutsch?|*hungrig|wütend|glücklich|müde',
        'Was heißt „Hose“ auf Englisch?|*trousers|hose|shirt|shoes',
        'Was bedeutet „Wednesday“ auf Deutsch?|*Mittwoch|Montag|Donnerstag|Dienstag',
        'Was heißt „Erdbeere“ auf Englisch?|*strawberry|raspberry|blueberry|cherry',
        'Was bedeutet „to buy“ auf Deutsch?|*kaufen|verkaufen|bauen|bringen',
        '>Sortiere die englischen Monate nach dem Kalender:|January|April|July|October',
        '>Sortiere die englischen Wörter von klein nach groß:|tiny|small|big|huge'
      ],
      m: [
        'Was bedeutet „to lend“ auf Deutsch?|*jemandem etwas leihen|sich etwas ausleihen|landen|lernen',
        'Was heißt „Werkzeug“ auf Englisch?|*tool|work|stool|tooth',
        'Was bedeutet „although“ auf Deutsch?|*obwohl|deshalb|außerdem|immer',
        'Wie lautet die Vergangenheitsform (simple past) von „to buy“?|*bought|buyed|brought|bayed',
        'Was heißt „Umwelt“ auf Englisch?|*environment|surrounding|nature|world',
        'Was bedeutet „to explain“ auf Deutsch?|*erklären|erfahren|erlauben|erzählen',
        'Was heißt „Erfahrung“ auf Englisch?|*experience|experiment|expert|expedition',
        'Was bedeutet „rarely“ auf Deutsch?|*selten|wirklich|schnell|früh',
        'Welche Wörter bedeuten „schnell“? (mehrere richtig)|*fast|*quick|slow|late',
        '>Sortiere die englischen Tageszeiten von früh nach spät:|morning|noon|afternoon|evening',
        '>Sortiere die Steigerung von „good“:|good|better|best'
      ],
      s: [
        'Was bedeutet „to annoy“ auf Deutsch?|*ärgern, nerven|ankündigen|annehmen|anzeigen',
        'Was bedeutet „to emphasize“ auf Deutsch?|*betonen|vermeiden|ermöglichen|erweitern',
        'Was heißt „Gewissen“ auf Englisch?|*conscience|consciousness|science|conscious',
        'Was bedeutet „reliable“ auf Deutsch?|*zuverlässig|erleichtert|religiös|bedauerlich',
        'Was bedeutet „ambiguous“ auf Deutsch?|*mehrdeutig|ehrgeizig|beidhändig|ungewöhnlich',
        'Was heißt „Nachhaltigkeit“ auf Englisch?|*sustainability|durability|stability|suitability',
        'Wie lautet das Partizip Perfekt (past participle) von „to write“?|*written|wrote|writed|writing',
        'Was bedeutet das englische Wort „chef“ auf Deutsch?|*Koch, Köchin|Chef, Vorgesetzter|Kellner|Bäcker',
        '>Sortiere die Formen von „to swim“ (Grundform, simple past, past participle):|swim|swam|swum',
        '>Sortiere die Formen von „to begin“ (Grundform, simple past, past participle):|begin|began|begun'
      ]
    }
  };
  var F = window.FRAGEN; if (!F) return;
  Object.keys(X).forEach(function (c) {
    var d = F.daten[c] = F.daten[c] || {};
    Object.keys(X[c]).forEach(function (l) { d[l] = (d[l] || []).concat(X[c][l]); });
  });
})();
