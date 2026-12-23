/* MyGame – eingebauter Fragenkatalog
   Format je Zeile:  Frage|*richtig|falsch|falsch   (* = richtige Antwort, mehrere * = mehrere richtig)
                     #Schätzfrage|Zahl|Einheit
   Stufen: k = Kinder (ab ca. 6), l = leicht, m = mittel, s = schwer
   Die Antworten werden beim Erstellen des Quiz gemischt. */
window.FRAGEN = {
  stufen: [
    { id: 'k', name: 'Kinder', icon: '🧒', info: 'ab ca. 6 Jahren' },
    { id: 'l', name: 'Leicht', icon: '🙂', info: '' },
    { id: 'm', name: 'Mittel', icon: '🤔', info: '' },
    { id: 's', name: 'Schwer', icon: '🧠', info: '' }
  ],
  kategorien: [
    { id: 'allg', name: 'Allgemeinwissen', icon: '💡' },
    { id: 'sport', name: 'Sport', icon: '⚽' },
    { id: 'tv', name: 'Film & TV', icon: '🎬' },
    { id: 'erde', name: 'Erdkunde & Geologie', icon: '🌍' },
    { id: 'bio', name: 'Biologie & Tiere', icon: '🦊' },
    { id: 'tech', name: 'Technik & Wissenschaft', icon: '🔬' },
    { id: 'ges', name: 'Gesundheit & Körper', icon: '❤️' },
    { id: 'gesch', name: 'Geschichte', icon: '🏰' },
    { id: 'musik', name: 'Musik', icon: '🎵' },
    { id: 'essen', name: 'Essen & Trinken', icon: '🍕' },
    { id: 'engl', name: 'Englisch (Vokabeln)', icon: '🔤' }
  ],
  daten: {
    allg: {
      k: [
        'Wie viele Tage hat eine Woche?|*7|5|6|10',
        'Welche Farbe entsteht, wenn man Blau und Gelb mischt?|*Grün|Lila|Orange|Braun',
        'Wie viele Beine hat eine Spinne?|*8|6|4|10',
        'Welche Jahreszeit kommt nach dem Winter?|*Frühling|Sommer|Herbst',
        'Wie viele Monate hat ein Jahr?|*12|10|11|13',
        'Bei welcher Ampelfarbe muss man stehen bleiben?|*Rot|Grün|Blau',
        'Welche Form hat ein Stoppschild?|*Achteck|Kreis|Dreieck|Quadrat',
        'Wie viele Ecken hat ein Dreieck?|*3|4|5',
        'Welches Tier macht „Muh“?|*Kuh|Schaf|Ziege|Pferd',
        'Womit schreibt man an eine Schultafel?|*Kreide|Pinsel|Schere',
        'Wie viele Finger hast du an beiden Händen zusammen?|*10|8|5|12'
      ],
      l: [
        'Wie viele Minuten hat eine Stunde?|*60|100|30|90',
        'Welcher Tag kommt nach Mittwoch?|*Donnerstag|Dienstag|Freitag|Samstag',
        'Wie heißt die Hauptstadt von Deutschland?|*Berlin|München|Hamburg|Bonn',
        'Wie viele Stunden hat ein Tag?|*24|12|20|48',
        'Was misst ein Thermometer?|*Temperatur|Gewicht|Länge|Zeit',
        'Wie viele Ecken hat ein Würfel?|*8|6|12|4',
        'Wie viele Tage hat der Februar in einem Schaltjahr?|*29|28|30|31',
        'Welche Währung gibt es in Deutschland?|*Euro|Mark|Dollar|Franken',
        'Wie viele Buchstaben hat das Alphabet (ohne Ä, Ö, Ü und ß)?|*26|24|28|30',
        'Was ist länger: ein Kilometer oder eine Meile?|*Eine Meile|Ein Kilometer|Beide sind gleich lang',
        'Wie viele Jahre hat ein Jahrhundert?|*100|1000|10|50'
      ],
      m: [
        'Wie nennt man ein Wort, das man vorwärts und rückwärts gleich liest (z. B. „Anna“)?|*Palindrom|Anagramm|Synonym|Homonym',
        'Wie viele Sekunden hat eine Stunde?|*3600|360|6000|1440',
        'Welche Zahl bedeutet die römische Ziffer „X“?|*10|5|50|100',
        'Wie viele Felder hat ein Schachbrett?|*64|36|81|100',
        'Wie viele Bundesländer hat Deutschland?|*16|12|14|18',
        'Wofür steht die Abkürzung „z. B.“?|*zum Beispiel|zurück bitte|zu Besuch|zuletzt bearbeitet',
        'Nach wie vielen Ehejahren feiert man die Goldene Hochzeit?|*50|25|40|60',
        'Wie viele Stück sind ein Dutzend?|*12|10|20|6',
        'Welches Tier ist das Wappentier Deutschlands?|*Adler|Löwe|Bär|Hirsch',
        'Wie nennt man jemanden, der Briefmarken sammelt?|*Philatelist|Numismatiker|Archivar|Kartograf',
        '#Wie viele Einwohner hat Deutschland ungefähr (in Millionen)?|84|Mio.'
      ],
      s: [
        'In welcher Stadt wird der Friedensnobelpreis verliehen?|*Oslo|Stockholm|Genf|Kopenhagen',
        'Wie heißt die Angst vor Spinnen?|*Arachnophobie|Klaustrophobie|Akrophobie|Agoraphobie',
        'Wie viele Nullen hat eine Milliarde?|*9|6|12|8',
        'Welche römische Ziffer steht für 500?|*D|C|M|L',
        'Wie groß ist die Quersumme von 2026?|*10|8|12|9',
        'Wie nennt man die Lehre von den Wappen?|*Heraldik|Numismatik|Genealogie|Sphragistik',
        'Welche Sprache hat weltweit die meisten Muttersprachler?|*Chinesisch (Mandarin)|Englisch|Spanisch|Hindi',
        'Wie viele Karten hat ein Skatblatt?|*32|52|36|24',
        'Der wievielte Hochzeitstag ist die Silberne Hochzeit?|*Der 25.|Der 10.|Der 40.|Der 50.',
        '#Wie viele Staaten sind Mitglied der Vereinten Nationen (UNO)?|193|Staaten',
        '#Wie viele Minuten hat ein Tag?|1440|Minuten'
      ]
    },
    sport: {
      k: [
        'Mit welchem Körperteil dürfen Feldspieler beim Fußball den Ball nicht spielen?|*Mit der Hand|Mit dem Fuß|Mit dem Kopf',
        'Welche Form hat ein Fußball?|*Rund|Eckig|Dreieckig',
        'Wie viele Räder hat ein Fahrrad?|*2|3|4',
        'Welche Sportart spielt man mit Schläger und Federball?|*Badminton|Fußball|Basketball|Handball',
        'Was trägt man beim Radfahren zum Schutz auf dem Kopf?|*Einen Helm|Eine Mütze|Eine Krone',
        'Wohin wirft man beim Basketball den Ball?|*In einen Korb|In ein Tor|Über ein Netz',
        'Welche Farbe hat die Medaille für den 1. Platz?|*Gold|Silber|Bronze',
        'Womit fährt man auf dem Eis?|*Mit Schlittschuhen|Mit Rollschuhen|Mit Gummistiefeln',
        'Wie viele Tore gibt es auf einem Fußballfeld?|*2|1|4',
        'Wo schwimmt man im Sportunterricht?|*Im Schwimmbad|In der Turnhalle|Auf dem Sportplatz'
      ],
      l: [
        'Wie viele Spieler einer Fußballmannschaft stehen gleichzeitig auf dem Feld?|*11|10|9|12',
        'Wie viele Spieler einer Handballmannschaft stehen gleichzeitig auf dem Feld (mit Torwart)?|*7|6|5|11',
        'Wie oft finden Olympische Sommerspiele statt?|*Alle 4 Jahre|Jedes Jahr|Alle 2 Jahre|Alle 5 Jahre',
        'Wie viele Ringe hat das olympische Symbol?|*5|4|6|7',
        'Wie lange dauert ein Fußballspiel ohne Nachspielzeit?|*90 Minuten|60 Minuten|80 Minuten|120 Minuten',
        'Welche Sportart wird im Turnier von Wimbledon gespielt?|*Tennis|Golf|Badminton|Tischtennis',
        'Wie heißt die höchste deutsche Fußball-Liga der Männer?|*Bundesliga|Oberliga|Premier League|Serie A',
        'Wie viele Punkte zählt im Basketball ein Korb von außerhalb der Dreierlinie?|*3|2|1|4',
        'Womit spielt man Eishockey?|*Mit einem Puck|Mit einem Ball|Mit einem Federball|Mit einer Kugel',
        'In welcher Sportart gibt es den Elfmeter?|*Fußball|Basketball|Tennis|Golf'
      ],
      m: [
        'Wie lange dauert eine Halbzeit im Handball bei Erwachsenen?|*30 Minuten|20 Minuten|45 Minuten|25 Minuten',
        'Wie lang ist ein Marathon?|*42,195 km|40 km|21,1 km|50 km',
        'In welchem Land fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?|*Griechenland|Frankreich|England|USA',
        'Wie viele Spieler einer Volleyballmannschaft stehen auf dem Feld?|*6|5|7|8',
        'Welche Sportart verbindet man mit der „Tour de France“?|*Radsport|Laufen|Motorsport|Segeln',
        'Wie viele Löcher hat ein normaler Golfplatz?|*18|9|12|24',
        'Wie nennt man es, wenn ein Spieler in einem Fußballspiel drei Tore schießt?|*Hattrick|Strike|Ass|Birdie',
        'In welcher Sportart gibt es den „Slam Dunk“?|*Basketball|Volleyball|Tennis|Handball',
        'Wie hoch hängt ein Basketballkorb?|*3,05 m|2,50 m|3,50 m|2,80 m',
        'Wie heißt der Strafwurf im Handball?|*Siebenmeter|Elfmeter|Freistoß|Einwurf',
        '#Wie viele Meter ist eine Stadionrunde auf der innersten Bahn lang?|400|m'
      ],
      s: [
        'In welcher Stadt fanden die Olympischen Sommerspiele 1972 statt?|*München|Berlin|Rom|Montreal',
        'Wie schwer ist die Kugel beim Kugelstoßen der Männer?|*7,26 kg|5 kg|6 kg|8,5 kg',
        'Wie lange dauert ein Drittel im Eishockey?|*20 Minuten|15 Minuten|30 Minuten|25 Minuten',
        'Wie viele Spieler einer Rugby-Union-Mannschaft stehen auf dem Feld?|*15|11|13|12',
        'In welcher Sportart wird der „Stanley Cup“ vergeben?|*Eishockey|Basketball|Baseball|American Football',
        'Was bedeutet „Love“ beim Tennis?|*Null Punkte|Einstand|Vorteil|Satzball',
        'Wie heißt der Weltverband im Fußball?|*FIFA|UEFA|IOC|DFB',
        'Wie groß ist ein Handballtor?|*3 m breit, 2 m hoch|2 m breit, 3 m hoch|5 m breit, 2 m hoch|3 m breit, 2,44 m hoch',
        'Welche zwei Sportarten verbindet der Biathlon?|*Skilanglauf und Schießen|Skispringen und Langlauf|Schwimmen und Laufen|Eisschnelllauf und Schießen',
        'Wie viele Spieler hat ein Team im Beachvolleyball?|*2|3|4|6',
        '#Wie breit ist ein Fußballtor (in Metern)?|7,32|m'
      ]
    },
    tv: {
      k: [
        'Welche Farbe hat die Maus aus „Die Sendung mit der Maus“?|*Orange|Grau|Blau|Grün',
        'Wie heißt der Schneemann aus „Die Eiskönigin“?|*Olaf|Sven|Kristoff',
        'Was für ein Tier ist Nemo?|*Ein Fisch|Eine Schildkröte|Ein Krebs',
        'Wie heißt die bekannte Zeichentrick-Biene?|*Maja|Paula|Lotta|Emma',
        'Was für ein Tier ist Benjamin Blümchen?|*Ein Elefant|Ein Pferd|Eine Giraffe|Ein Löwe',
        'Was ist Bibi Blocksberg?|*Eine Hexe|Eine Prinzessin|Eine Meerjungfrau|Eine Fee',
        'Welche Farbe hat SpongeBob?|*Gelb|Rosa|Grün|Blau',
        'Wie heißt der kleine Disney-Elefant, der mit seinen großen Ohren fliegen kann?|*Dumbo|Bambi|Simba|Balu',
        'In welchem Film ist der Löwe Simba die Hauptfigur?|*Der König der Löwen|Das Dschungelbuch|Bambi',
        'Was für ein Tier ist Micky?|*Eine Maus|Eine Ente|Ein Hund|Eine Katze'
      ],
      l: [
        'Wie heißt die Zauberschule in „Harry Potter“?|*Hogwarts|Narnia|Mittelerde|Askaban',
        'Wie heißt der Bär im „Dschungelbuch“?|*Balu|Baghira|Shir Khan|Kaa',
        'Welche Farbe haben die Minions?|*Gelb|Grün|Blau|Rot',
        'Wie heißt der Cowboy in „Toy Story“?|*Woody|Buzz|Rex|Andy',
        'Wie heißt die kleine Meerjungfrau bei Disney?|*Arielle|Elsa|Belle|Rapunzel',
        'Wer wohnt in einer Ananas ganz tief im Meer?|*SpongeBob|Patrick|Nemo|Dorie',
        'Wie heißt die gelbe Zeichentrickfamilie aus Springfield?|*Die Simpsons|Die Flintstones|Die Griffins|Die Addams',
        'Wie heißen die zwei Schwestern in „Die Eiskönigin“?|*Elsa und Anna|Lilo und Nani|Anna und Belle|Elsa und Arielle',
        'Was ist Shrek?|*Ein Oger|Ein Drache|Ein Zwerg|Ein Riese',
        'Wie heißt der bekannte Weihnachtsfilm aus dem Jahr 1973 mit Aschenbrödel?|*Drei Haselnüsse für Aschenbrödel|Drei Wünsche für Aschenbrödel|Aschenbrödel und der Prinz|Der gläserne Schuh'
      ],
      m: [
        'Wie heißt der Sohn von Darth Vader in „Star Wars“?|*Luke Skywalker|Han Solo|Obi-Wan Kenobi|Anakin Skywalker',
        'Welcher Schauspieler spielte Jack in „Titanic“?|*Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp',
        'Welche Krimireihe läuft seit 1970 im Ersten?|*Tatort|Derrick|Der Alte|SOKO',
        'In welcher Stadt spielt die Serie „Friends“?|*New York|Los Angeles|Chicago|Boston',
        'Wie heißt der Hobbit, der den Einen Ring nach Mordor trägt?|*Frodo|Bilbo|Pippin|Merry',
        'Welches Studio hat „Findet Nemo“ gemacht?|*Pixar|DreamWorks|Illumination|Studio Ghibli',
        'Wie heißt der Erfinder der Zeitmaschine in „Zurück in die Zukunft“?|*Doc Brown|Marty McFly|Dr. Frankenstein|Professor X',
        'Welcher Geheimagent hat die Nummer 007?|*James Bond|Ethan Hunt|Jason Bourne|Jack Ryan',
        'Welches Haustier hat Harry Potter?|*Eine Eule|Eine Katze|Eine Kröte|Eine Ratte',
        'Wie heißt der Butler von Batman?|*Alfred|James|Jarvis|Sebastian',
        '#In welchem Jahr kam der erste „Harry Potter“-Film ins Kino?|2001|'
      ],
      s: [
        'Wer führte Regie bei „Der weiße Hai“ (1975)?|*Steven Spielberg|George Lucas|Martin Scorsese|Francis Ford Coppola',
        'Welcher Film gewann bei der Oscarverleihung 1998 den Preis als bester Film?|*Titanic|Der Soldat James Ryan|Shakespeare in Love|Forrest Gump',
        'Auf welchem Planeten wächst Luke Skywalker auf?|*Tatooine|Hoth|Naboo|Endor',
        'Wie heißt das Raumschiff von Captain Kirk?|*USS Enterprise|Millennium Falcon|Serenity|Galactica',
        'Welcher deutsche Film gewann 2007 den Oscar als bester fremdsprachiger Film?|*Das Leben der Anderen|Good Bye, Lenin!|Der Untergang|Lola rennt',
        'Von welchem Gleis fährt der Hogwarts-Express ab?|*Gleis 9 ¾|Gleis 7 ½|Gleis 10 ¼|Gleis 3 ¾',
        'Wie heißt der Erzfeind von Sherlock Holmes?|*Professor Moriarty|Dr. Watson|Inspektor Lestrade|Mycroft Holmes',
        'Wer spielte die Hauptrolle in „Forrest Gump“?|*Tom Hanks|Kevin Costner|Robin Williams|Tom Cruise',
        'In welcher Serie kämpfen Adelshäuser um den „Eisernen Thron“?|*Game of Thrones|Der Herr der Ringe|The Witcher|Vikings',
        'Wie heißt der Zauberer, der Frodo und die Gefährten anführt?|*Gandalf|Saruman|Radagast|Elrond',
        '#Wie viele Filme hat die ursprüngliche „Harry Potter“-Filmreihe?|8|Filme'
      ]
    },
    erde: {
      k: [
        'Was kommt aus einem Vulkan heraus?|*Heiße Lava|Kaltes Wasser|Schnee',
        'Wo ist es sehr kalt?|*Am Nordpol|In der Wüste|Am Strand im Sommer',
        'Wie schmeckt Meerwasser?|*Salzig|Süß|Sauer',
        'Welche Farbe hat Wasser auf Landkarten meistens?|*Blau|Grün|Braun|Gelb',
        'Was ist die Sonne?|*Ein Stern|Ein Planet|Ein Mond',
        'Wie nennt man viel Schnee, der einen Berg hinunterrutscht?|*Lawine|Welle|Wolke',
        'Auf welchem Planeten leben wir?|*Auf der Erde|Auf dem Mars|Auf der Sonne',
        'Was ist höher: ein Berg oder ein Hügel?|*Ein Berg|Ein Hügel|Beide gleich',
        'Was entsteht oft, wenn die Sonne scheint und es gleichzeitig regnet?|*Ein Regenbogen|Ein Gewitter|Schnee',
        'Woraus besteht eine Sandwüste vor allem?|*Aus Sand|Aus Eis|Aus Wasser'
      ],
      l: [
        'Wie heißt der höchste Berg Deutschlands?|*Zugspitze|Brocken|Feldberg|Watzmann',
        'Welcher Ozean ist der größte?|*Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean',
        'Wie heißt die Hauptstadt von Frankreich?|*Paris|Lyon|Marseille|Nizza',
        'Welcher Fluss fließt durch Hamburg?|*Elbe|Rhein|Donau|Main',
        'Auf welchem Kontinent liegt Ägypten?|*Afrika|Asien|Europa|Südamerika',
        'Wie heißt die größte Insel Deutschlands?|*Rügen|Sylt|Usedom|Fehmarn',
        'Welches Land hat die Form eines Stiefels?|*Italien|Spanien|Griechenland|Portugal',
        'Welches ist das flächenmäßig größte Land der Erde?|*Russland|Kanada|China|USA',
        'Wie heißt das heiße, flüssige Gestein, das aus einem Vulkan fließt?|*Lava|Granit|Marmor|Kreide',
        'Durch welche dieser Städte fließt der Rhein NICHT?|*München|Köln|Düsseldorf|Basel'
      ],
      m: [
        'Wie heißt der längste Fluss Europas?|*Wolga|Donau|Rhein|Dnepr',
        'Wie heißt die Bundesstadt (Hauptstadt) der Schweiz?|*Bern|Zürich|Genf|Basel',
        'In welchem Gebirge liegt der Mount Everest?|*Himalaya|Anden|Alpen|Rocky Mountains',
        'Welches Gestein entsteht, wenn Lava abkühlt?|*Basalt|Marmor|Sandstein|Kalkstein',
        'Wie nennt man Forscher, die Erdbeben untersuchen?|*Seismologen|Meteorologen|Ozeanografen|Astronomen',
        'Wie heißt die größte heiße Wüste der Erde?|*Sahara|Gobi|Kalahari|Atacama',
        'An wie viele Länder grenzt Deutschland?|*9|7|8|10',
        'Durch welche dieser Hauptstädte fließt die Donau NICHT?|*Prag|Wien|Budapest|Belgrad',
        'Was ist ein Fjord?|*Eine lange, schmale Meeresbucht|Ein Wüstensturm|Ein hoher Wasserfall|Eine Vulkaninsel',
        'Welche Ozeane grenzen an Afrika? (mehrere richtig)|*Atlantik|*Indischer Ozean|Pazifik|Arktischer Ozean',
        '#Wie hoch ist der Mount Everest (in Metern)?|8849|m'
      ],
      s: [
        'Welches ist das härteste natürliche Mineral?|*Diamant|Quarz|Korund|Topas',
        'Wie heißt der Superkontinent, der vor rund 300 Millionen Jahren fast alle Landmassen vereinte?|*Pangaea|Laurasia|Atlantis|Rodinia',
        'Wie heißt die Skala für die Härte von Mineralen?|*Mohs-Skala|Richterskala|Beaufortskala|pH-Skala',
        'Wo liegt die tiefste bekannte Stelle der Weltmeere?|*Im Marianengraben|Im Puerto-Rico-Graben|Im Tonga-Graben|Im Atacamagraben',
        'Welches ist der flächenmäßig größte See Afrikas?|*Victoriasee|Tanganjikasee|Malawisee|Tschadsee',
        'Wie nennt man die äußerste feste Schicht der Erde?|*Erdkruste|Erdmantel|Erdkern|Asthenosphäre',
        'In welchem Land liegt der Vulkan Ätna?|*Italien|Griechenland|Island|Spanien',
        'Welches Gestein entsteht aus Kalkstein durch Hitze und Druck?|*Marmor|Granit|Basalt|Schiefer',
        'Wie heißt die Hauptstadt von Kanada?|*Ottawa|Toronto|Vancouver|Montreal',
        'Mit welcher Skala wurde früher meist die Stärke von Erdbeben angegeben?|*Richterskala|Beaufortskala|Mohs-Skala|Kelvin-Skala',
        '#Wie lang ist der Rhein ungefähr (in km)?|1230|km'
      ]
    },
    bio: {
      k: [
        'Welches Tier hat einen sehr langen Hals?|*Giraffe|Elefant|Nilpferd|Zebra',
        'Was frisst ein Hase gerne?|*Karotten|Fleisch|Fisch',
        'Welches dieser Tiere kann fliegen?|*Ein Vogel|Ein Hund|Eine Katze|Ein Fisch',
        'Wie nennt man ein Pferdebaby?|*Fohlen|Kalb|Ferkel|Lamm',
        'Welches Tier hat schwarz-weiße Streifen?|*Zebra|Elefant|Eisbär|Frosch',
        'Woraus wird ein Schmetterling?|*Aus einer Raupe|Aus einem Fisch|Aus einer Blume',
        'Was brauchen Pflanzen zum Wachsen?|*Wasser und Licht|Schokolade|Musik',
        'Welches Tier legt Eier?|*Huhn|Hund|Kuh|Pferd',
        'Wo lebt ein Fisch?|*Im Wasser|In der Luft|Unter der Erde',
        'Welches ist das größte Tier an Land?|*Elefant|Giraffe|Nashorn|Bär'
      ],
      l: [
        'Welches ist das größte Tier der Welt?|*Blauwal|Elefant|Weißer Hai|Giraffe',
        'Wie viele Beine hat ein Insekt?|*6|8|4|10',
        'Welches dieser Tiere hält Winterschlaf?|*Igel|Fuchs|Reh|Hase',
        'Welches Gas geben Pflanzen bei Licht ab?|*Sauerstoff|Kohlendioxid|Stickstoff|Helium',
        'Wie nennt man Tiere, die nur Pflanzen fressen?|*Pflanzenfresser|Fleischfresser|Allesfresser',
        'Welches dieser Tiere ist ein Säugetier?|*Delfin|Hai|Lachs|Krokodil',
        'Welcher Vogel kann nicht fliegen?|*Pinguin|Adler|Spatz|Taube',
        'Wie nennt man ein Schafbaby?|*Lamm|Fohlen|Kalb|Zicklein',
        'Wovon ernähren sich Pandas hauptsächlich?|*Bambus|Fisch|Honig|Gras',
        'Welches ist das schnellste Landtier?|*Gepard|Löwe|Pferd|Antilope'
      ],
      m: [
        'Wie viele Herzen hat ein Oktopus?|*3|1|2|8',
        'Wie heißt der grüne Farbstoff in Blättern?|*Chlorophyll|Karotin|Melanin|Hämoglobin',
        'Welches dieser Tiere ist KEIN Säugetier?|*Krokodil|Wal|Fledermaus|Delfin',
        'Wie nennt man die Verwandlung von der Kaulquappe zum Frosch?|*Metamorphose|Mutation|Photosynthese|Evolution',
        'Zu welcher Tiergruppe gehört der Wal?|*Säugetiere|Fische|Reptilien|Amphibien',
        'Welches dieser Tiere ist ein Spinnentier?|*Skorpion|Käfer|Ameise|Tausendfüßer',
        'In welchem Teil der Zelle liegt das Erbgut?|*Im Zellkern|In der Zellwand|In der Vakuole|Im Zellsaft',
        'Welche dieser Tiere sind Säugetiere? (mehrere richtig)|*Fledermaus|*Wal|*Igel|Pinguin|Hai',
        'Wie nennt man die Larve einer Fliege?|*Made|Raupe|Kaulquappe|Puppe',
        'Wie nennt man ein männliches Huhn?|*Hahn|Henne|Küken|Gockelchen',
        '#Wie viele Beine hat ein Hummer (Scheren mitgezählt)?|10|Beine'
      ],
      s: [
        'Wie heißt die Wissenschaft von den Pilzen?|*Mykologie|Zoologie|Ornithologie|Entomologie',
        'Welches Zellorganell nennt man das „Kraftwerk der Zelle“?|*Mitochondrium|Ribosom|Golgi-Apparat|Zellkern',
        'Welches dieser Tiere hat blaues Blut?|*Tintenfisch|Frosch|Hai|Schlange',
        'Wie heißt die Lehre von den Vögeln?|*Ornithologie|Ichthyologie|Herpetologie|Entomologie',
        'Wie viele Chromosomen hat ein Mensch normalerweise?|*46|23|44|48',
        'Welches Säugetier legt Eier?|*Schnabeltier|Känguru|Koala|Gürteltier',
        'Wie nennt man Pflanzen, die in trockenen Gebieten Wasser in Blättern oder Stamm speichern?|*Sukkulenten|Epiphyten|Farne|Moose',
        'Welcher Vogel legt die größten Eier?|*Strauß|Emu|Albatros|Kondor',
        'Was ist die DNA?|*Der Träger der Erbinformation|Ein Verdauungsenzym|Ein Hormon|Ein Blutbestandteil',
        'Aus wie vielen Magenabschnitten besteht der Magen einer Kuh?|*4|1|2|3',
        '#Wie schnell kann ein Gepard ungefähr laufen (in km/h)?|110|km/h'
      ]
    },
    tech: {
      k: [
        'Was braucht ein Handy, damit es funktioniert?|*Strom aus dem Akku|Wasser|Benzin',
        'Was hält im Kühlschrank das Essen frisch?|*Kälte|Wärme|Licht',
        'Was fährt auf Schienen?|*Ein Zug|Ein Auto|Ein Fahrrad|Ein Schiff',
        'Womit fliegt man in den Urlaub?|*Mit dem Flugzeug|Mit dem U-Boot|Mit dem Traktor',
        'Was zieht Gegenstände aus Eisen an?|*Ein Magnet|Ein Luftballon|Ein Stein',
        'Was „tankt“ ein Elektroauto?|*Strom|Benzin|Wasser',
        'Was wird aus Wasser, wenn es sehr kalt wird?|*Eis|Dampf|Saft',
        'Womit kann man weit entfernte Sterne besser sehen?|*Mit einem Fernrohr|Mit einer Lupe|Mit einer Sonnenbrille',
        'Was hat eine Computertastatur?|*Tasten|Räder|Flügel',
        'Womit telefoniert man?|*Mit dem Telefon|Mit dem Fernseher|Mit dem Kühlschrank'
      ],
      l: [
        'Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?|*100 °C|50 °C|80 °C|150 °C',
        'Welcher Planet ist der größte in unserem Sonnensystem?|*Jupiter|Saturn|Erde|Neptun',
        'Was zeigt ein Kompass an?|*Die Himmelsrichtung|Die Uhrzeit|Die Temperatur|Die Geschwindigkeit',
        'Wie viele Planeten hat unser Sonnensystem?|*8|9|7|10',
        'Wie heißt der natürliche Begleiter (Trabant) der Erde?|*Der Mond|Die Sonne|Der Mars|Die ISS',
        'Mit welchem Gerät bringt man ein Dokument auf Papier?|*Drucker|Scanner|Router|Monitor',
        'Wer baute 1886 das erste Automobil mit Benzinmotor?|*Carl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche',
        'Welches Gas brauchen wir Menschen zum Atmen?|*Sauerstoff|Kohlendioxid|Helium|Wasserstoff',
        'Was speichert man auf einem USB-Stick?|*Daten|Strom|Wasser|Licht',
        'Aus welchen Elementen besteht Wasser?|*Wasserstoff und Sauerstoff|Kohlenstoff und Sauerstoff|Stickstoff und Wasserstoff|Helium und Sauerstoff'
      ],
      m: [
        'In welcher Einheit misst man elektrische Spannung?|*Volt|Watt|Ampere|Ohm',
        'Welches chemische Zeichen hat Gold?|*Au|Go|Ag|Gd',
        'Wer stellte die Relativitätstheorie auf?|*Albert Einstein|Isaac Newton|Galileo Galilei|Nikola Tesla',
        'Welches Bauteil ist das „Gehirn“ eines Computers?|*Der Prozessor (CPU)|Die Festplatte|Das Netzteil|Der Lüfter',
        'Wie viele Bit hat ein Byte?|*8|4|10|16',
        'Was misst man in Hertz?|*Frequenz|Temperatur|Gewicht|Lautstärke',
        'Welches Metall ist bei Raumtemperatur flüssig?|*Quecksilber|Blei|Zinn|Aluminium',
        'Wer erfand in Europa den Buchdruck mit beweglichen Lettern?|*Johannes Gutenberg|Martin Luther|Leonardo da Vinci|Albrecht Dürer',
        'Welche chemische Formel hat Wasser?|*H₂O|CO₂|O₂|NaCl',
        'Welche Farbe liegt beim Regenbogen ganz außen?|*Rot|Violett|Grün|Gelb',
        '#Wie schnell ist Schall in Luft ungefähr (in Metern pro Sekunde)?|343|m/s'
      ],
      s: [
        'Welches ist das leichteste chemische Element?|*Wasserstoff|Helium|Lithium|Sauerstoff',
        'Wie schnell ist Licht ungefähr?|*300.000 km pro Sekunde|30.000 km pro Sekunde|3.000 km pro Sekunde|3 Millionen km pro Sekunde',
        'Wer entwickelte das World Wide Web?|*Tim Berners-Lee|Bill Gates|Steve Jobs|Alan Turing',
        'Welches Element hat das chemische Symbol „Fe“?|*Eisen|Fluor|Phosphor|Blei',
        'Was gibt ein Lichtjahr an?|*Eine Entfernung|Eine Zeitspanne|Eine Helligkeit|Eine Geschwindigkeit',
        'Wie nennt man Zahlen, die nur durch 1 und sich selbst teilbar sind?|*Primzahlen|Quadratzahlen|Bruchzahlen|Dezimalzahlen',
        'In welchem Jahr landeten erstmals Menschen auf dem Mond?|*1969|1959|1972|1965',
        'Welches Gas hat den größten Anteil an der Luft?|*Stickstoff|Sauerstoff|Kohlendioxid|Argon',
        'Was misst ein Barometer?|*Den Luftdruck|Die Luftfeuchtigkeit|Die Windgeschwindigkeit|Die Temperatur',
        'Wofür steht die Abkürzung „PDF“?|*Portable Document Format|Printed Data File|Public Document Folder|Personal Data Format',
        '#Bei wie viel Grad Celsius liegt der absolute Nullpunkt (gerundet)?|-273|°C'
      ]
    },
    ges: {
      k: [
        'Womit riechen wir?|*Mit der Nase|Mit den Ohren|Mit den Augen|Mit dem Mund',
        'Wie oft am Tag sollte man die Zähne putzen?|*Mindestens zweimal|Einmal pro Woche|Nie',
        'Was sollte man vor dem Essen tun?|*Hände waschen|Schuhe putzen|Fernsehen',
        'Wie viele Finger hat eine Hand?|*5|4|6|10',
        'Was davon ist besonders gesund?|*Obst und Gemüse|Nur Süßigkeiten|Nur Chips',
        'Womit hören wir?|*Mit den Ohren|Mit der Nase|Mit den Händen',
        'Was pumpt das Blut durch den Körper?|*Das Herz|Der Magen|Die Nase',
        'Was trinkt man am besten, wenn man Durst hat?|*Wasser|Limo|Cola',
        'Was schützt die Haut vor Sonnenbrand?|*Sonnencreme|Zahnpasta|Shampoo',
        'Wie heißt die Notrufnummer, wenn jemand schnell Hilfe braucht?|*112|123|555'
      ],
      l: [
        'Wie viele Zähne hat ein Milchgebiss?|*20|32|28|24',
        'Mit welchem Organ atmen wir?|*Mit der Lunge|Mit der Leber|Mit der Niere|Mit dem Magen',
        'Wie viele Sinne hat der Mensch nach der klassischen Einteilung?|*5|3|4|7',
        'Welche Notrufnummer gilt in ganz Europa für Rettungsdienst und Feuerwehr?|*112|110|911|117',
        'Wo wird unsere Nahrung verdaut?|*In Magen und Darm|In der Lunge|Im Herzen|Im Gehirn',
        'Wie heißt die rote Flüssigkeit in unseren Adern?|*Blut|Lymphe|Speichel|Schweiß',
        'Wie viel sollte ein Erwachsener pro Tag ungefähr trinken?|*1,5 bis 2 Liter|0,2 Liter|5 Liter|10 Liter',
        'Welches dieser Obststücke enthält besonders viel Vitamin C?|*Orange|Banane|Avocado|Dattel',
        'Was misst ein Fieberthermometer?|*Die Körpertemperatur|Den Puls|Den Blutdruck|Das Gewicht',
        'Wie hoch ist die normale Körpertemperatur ungefähr?|*37 °C|33 °C|40 °C|35 °C'
      ],
      m: [
        'Welches Vitamin bildet der Körper mit Hilfe von Sonnenlicht?|*Vitamin D|Vitamin C|Vitamin A|Vitamin K',
        'Welches ist der größte Knochen im menschlichen Körper?|*Der Oberschenkelknochen|Das Schienbein|Der Oberarmknochen|Das Becken',
        'Welches ist das größte Organ des Menschen?|*Die Haut|Die Leber|Die Lunge|Das Gehirn',
        'Wie viele Knochen hat ein erwachsener Mensch ungefähr?|*206|150|300|412',
        'Wie heißen die Blutgefäße, die das Blut zum Herzen zurückführen?|*Venen|Arterien|Kapillaren|Nerven',
        'Welches Organ bildet das Hormon Insulin?|*Die Bauchspeicheldrüse|Die Leber|Die Niere|Die Milz',
        'Wie viele Kammern hat das menschliche Herz?|*4|2|3|6',
        'Welche Blutgruppe gilt als „Universalspender“?|*0 negativ|AB positiv|A positiv|B negativ',
        'Wo sitzt der kleinste Knochen des Menschen?|*Im Ohr|In der Nase|Im kleinen Finger|Im kleinen Zeh',
        'Was hilft als Erste Hilfe bei einer kleinen Brandwunde?|*Mit lauwarmem Wasser kühlen|Butter daraufstreichen|Mehl daraufstreuen|Mit Eis kräftig reiben',
        '#Wie oft schlägt das Herz eines Erwachsenen in Ruhe ungefähr pro Minute?|70|Schläge'
      ],
      s: [
        'Wie lautet der Fachbegriff für Bluthochdruck?|*Hypertonie|Hypotonie|Tachykardie|Anämie',
        'Wie viel Blut hat ein Erwachsener ungefähr?|*5 bis 6 Liter|2 bis 3 Liter|8 bis 10 Liter|1 Liter',
        'Welcher Teil des Gehirns ist vor allem für das Gleichgewicht zuständig?|*Das Kleinhirn|Das Großhirn|Der Hirnstamm|Die Hypophyse',
        'Welches Vitamin ist wichtig für die Blutgerinnung?|*Vitamin K|Vitamin C|Vitamin D|Vitamin E',
        'Wer entdeckte das Penicillin?|*Alexander Fleming|Robert Koch|Louis Pasteur|Marie Curie',
        'Wie heißt die farbige Regenbogenhaut des Auges?|*Iris|Netzhaut|Hornhaut|Linse',
        'Wie viele Muskeln hat der Mensch ungefähr?|*Über 600|Etwa 100|Etwa 250|Über 2000',
        'Was bedeutet „Anämie“?|*Blutarmut|Bluthochdruck|Atemnot|Gelenkentzündung',
        'In welchem Organ wird die Galle gebildet?|*In der Leber|In der Gallenblase|Im Magen|In der Niere',
        'Welche Blutzellen transportieren den Sauerstoff?|*Rote Blutkörperchen|Weiße Blutkörperchen|Blutplättchen|Plasmazellen',
        '#Wie viele Zähne hat ein vollständiges Erwachsenengebiss (mit Weisheitszähnen)?|32|Zähne'
      ]
    },
    gesch: {
      k: [
        'Wer lebte früher auf Burgen?|*Ritter|Astronauten|Zauberer aus dem Weltall',
        'Welche riesigen Tiere lebten vor sehr, sehr langer Zeit?|*Dinosaurier|Einhörner|Drachen',
        'Womit reisten Menschen, bevor es Autos gab?|*Mit Kutschen|Mit Flugzeugen|Mit Raketen',
        'Was bauten die alten Ägypter für ihre Könige?|*Pyramiden|Hochhäuser|Bahnhöfe',
        'Wie hießen die Könige im alten Ägypten?|*Pharaonen|Kaiser|Sultane',
        'Was hatten die Menschen in der Steinzeit noch NICHT?|*Strom|Feuer|Werkzeuge aus Stein',
        'Was trug ein Ritter zum Schutz?|*Eine Rüstung|Einen Taucheranzug|Einen Schlafanzug',
        'Wie hießen die Seefahrer aus dem Norden mit den Drachenbooten?|*Wikinger|Römer|Cowboys',
        'Worauf schrieben die alten Ägypter?|*Auf Papyrus|Auf Plastik|Auf Glas',
        'Wer segelte in Geschichten mit Totenkopf-Flagge über die Meere?|*Piraten|Ritter|Bauern'
      ],
      l: [
        'In welchem Jahr fiel die Berliner Mauer?|*1989|1990|1961|1975',
        'Wer betrat als erster Mensch den Mond?|*Neil Armstrong|Juri Gagarin|Buzz Aldrin|Alexander Gerst',
        'Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?|*Konrad Adenauer|Willy Brandt|Helmut Kohl|Ludwig Erhard',
        'In welchem Jahr wurde Deutschland wiedervereinigt?|*1990|1989|1991|1985',
        'Wer erreichte 1492 mit seinen Schiffen Amerika?|*Christoph Kolumbus|Vasco da Gama|Marco Polo|James Cook',
        'Wer baute das Kolosseum?|*Die Römer|Die Griechen|Die Ägypter|Die Wikinger',
        'An welchem Tag feiert man den Tag der Deutschen Einheit?|*3. Oktober|9. November|1. Mai|17. Juni',
        'Mit welchem Spitznamen ist Kaiserin Elisabeth von Österreich bekannt?|*Sisi|Lili|Mimi|Gigi',
        'In welchem Land stehen die Pyramiden von Gizeh?|*Ägypten|Mexiko|Peru|Griechenland',
        'In welchem Jahr begann der Zweite Weltkrieg?|*1939|1914|1945|1933'
      ],
      m: [
        'In welchem Jahr begann der Erste Weltkrieg?|*1914|1918|1939|1871',
        'Wer wurde 1871 erster Kaiser des Deutschen Kaiserreichs?|*Wilhelm I.|Wilhelm II.|Friedrich der Große|Otto von Bismarck',
        'Wer veröffentlichte 1517 seine 95 Thesen?|*Martin Luther|Johannes Calvin|Jan Hus|Ulrich Zwingli',
        'Welche Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs verschüttet?|*Pompeji|Rom|Athen|Neapel',
        'Wer war Kleopatra?|*Eine Königin von Ägypten|Eine römische Kaiserin|Eine griechische Göttin|Eine Königin von Persien',
        'In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?|*1949|1945|1950|1955',
        'Wie hieß das Schiff, das 1912 nach einer Kollision mit einem Eisberg sank?|*Titanic|Lusitania|Bismarck|Gorch Fock',
        'Welcher Herrscher krönte sich 1804 zum Kaiser der Franzosen?|*Napoleon Bonaparte|Ludwig XIV.|Karl der Große|Ludwig XVI.',
        'Wer flog als erster Mensch ins Weltall?|*Juri Gagarin|Neil Armstrong|Sigmund Jähn|John Glenn',
        'Wie hieß die Grenzbefestigung der Römer in Germanien?|*Limes|Hadrianswall|Chinesische Mauer|Atlantikwall',
        '#In welchem Jahr wurde die Berliner Mauer gebaut?|1961|'
      ],
      s: [
        'In welchem Jahr wurde Karl der Große zum Kaiser gekrönt?|*800|1000|768|843',
        'Wer war der erste römische Kaiser?|*Augustus|Julius Caesar|Nero|Konstantin',
        'In welchem Jahr endete der Dreißigjährige Krieg?|*1648|1618|1555|1700',
        'Wie nennt man die Varusschlacht im Jahr 9 n. Chr. auch?|*Schlacht im Teutoburger Wald|Schlacht bei Hastings|Schlacht bei Waterloo|Schlacht auf dem Lechfeld',
        'Wer war 1990 bei der Wiedervereinigung Bundeskanzler?|*Helmut Kohl|Helmut Schmidt|Gerhard Schröder|Willy Brandt',
        'In welcher Stadt tagte 1919 die Nationalversammlung, die der ersten deutschen Republik ihren Namen gab?|*Weimar|Berlin|Frankfurt|Bonn',
        'Wer schrieb zusammen mit Friedrich Engels das „Kommunistische Manifest“?|*Karl Marx|Lenin|Rosa Luxemburg|Leo Trotzki',
        'Welche Stadt war von 1949 bis 1990 Regierungssitz der Bundesrepublik?|*Bonn|Berlin|Frankfurt|Köln',
        'Wie nannte man die große Pest-Epidemie im 14. Jahrhundert?|*Der Schwarze Tod|Die Spanische Grippe|Das große Fieber|Die Weiße Seuche',
        'Wer war der erste Präsident der USA?|*George Washington|Abraham Lincoln|Thomas Jefferson|John Adams',
        '#In welchem Jahr erreichte Kolumbus Amerika?|1492|'
      ]
    },
    musik: {
      k: [
        'Welches Instrument hat schwarze und weiße Tasten?|*Klavier|Trommel|Gitarre|Flöte',
        'Auf welches Instrument schlägt man mit Stöcken?|*Trommel|Geige|Trompete',
        'Welches Lied singt man am Geburtstag?|*Zum Geburtstag viel Glück|Stille Nacht|Alle meine Entchen',
        'In welches Instrument bläst man hinein?|*Flöte|Klavier|Trommel',
        'Was macht ein Chor?|*Singen|Tanzen|Malen',
        'Welches Lied singt man an Weihnachten?|*O Tannenbaum|Happy Birthday|Hänschen klein',
        'Welches Instrument hält man unter das Kinn und spielt es mit einem Bogen?|*Geige|Gitarre|Harfe',
        'Welche Tiere schwimmen in „Alle meine Entchen“ auf dem See?|*Enten|Hühner|Katzen',
        'Wie viele Saiten hat eine normale Gitarre?|*6|4|10|2',
        'Was kommt aus einem Lautsprecher?|*Musik und Töne|Gerüche|Farben'
      ],
      l: [
        'Wie viele Tasten hat ein normales Klavier?|*88|64|100|76',
        'Wer komponierte „Eine kleine Nachtmusik“?|*Wolfgang Amadeus Mozart|Ludwig van Beethoven|Johann Sebastian Bach|Joseph Haydn',
        'Aus welchem Land kamen die Beatles?|*England|USA|Irland|Australien',
        'Aus wie vielen Linien besteht ein Notensystem?|*5|4|6|7',
        'Welches ist das tiefste Streichinstrument im Orchester?|*Kontrabass|Cello|Bratsche|Geige',
        'Wer wurde „King of Pop“ genannt?|*Michael Jackson|Elvis Presley|Prince|Freddie Mercury',
        'Wer wurde „King of Rock ’n’ Roll“ genannt?|*Elvis Presley|Michael Jackson|Chuck Berry|Johnny Cash',
        'Zu welcher Instrumentengruppe gehört die Trompete?|*Blechblasinstrumente|Streichinstrumente|Schlaginstrumente|Holzblasinstrumente',
        'Welche Strophe des „Liedes der Deutschen“ ist heute die Nationalhymne?|*Die dritte|Die erste|Die zweite|Alle drei',
        'Was bedeutet „forte“ in der Musik?|*Laut|Leise|Schnell|Langsam'
      ],
      m: [
        'Welcher Komponist wurde taub und komponierte trotzdem weiter?|*Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Antonio Vivaldi',
        'Wer komponierte „Die vier Jahreszeiten“?|*Antonio Vivaldi|Johann Sebastian Bach|Georg Friedrich Händel|Joseph Haydn',
        'Aus welchem Land kommt die Band ABBA?|*Schweden|Norwegen|Dänemark|Finnland',
        'Wie hieß der Sänger der Band Queen?|*Freddie Mercury|Mick Jagger|Bono|Elton John',
        'Was bedeutet „piano“ in der Musik?|*Leise|Laut|Schnell|Langsam',
        'Wie viele Musiker spielen in einem Streichquartett?|*4|3|5|8',
        'In welcher Stadt wurde Mozart geboren?|*Salzburg|Wien|München|Prag',
        'Welches Instrument machte Jimi Hendrix berühmt?|*E-Gitarre|Schlagzeug|Klavier|Bass',
        'Aus wie vielen verschiedenen Tönen besteht eine Dur-Tonleiter (ohne den Grundton zu wiederholen)?|*7|8|5|12',
        'Aus welchem Land kommt der Reggae?|*Jamaika|Argentinien|Spanien|Brasilien',
        '#In welchem Jahr wurde Ludwig van Beethoven geboren?|1770|'
      ],
      s: [
        'Wer komponierte die Oper „Die Zauberflöte“?|*Wolfgang Amadeus Mozart|Giuseppe Verdi|Richard Wagner|Giacomo Puccini',
        'Wer komponierte den „Ring des Nibelungen“?|*Richard Wagner|Richard Strauss|Giuseppe Verdi|Carl Orff',
        'Wie lauten die Vornamen des Komponisten Bach, der die „Matthäus-Passion“ schrieb?|*Johann Sebastian|Johann Wolfgang|Carl Philipp Emanuel|Georg Friedrich',
        'Welches Instrument hat Pfeifen und meist auch Fußpedale?|*Orgel|Harfe|Cembalo|Akkordeon',
        'Wie viele Sinfonien hat Beethoven vollendet?|*9|5|7|12',
        'Was ist ein „Libretto“?|*Der Text einer Oper|Ein kleines Orchester|Eine Notenart|Ein Taktstock',
        'Wie heißt der Ton „C“, wenn man ihn um einen Halbton erhöht?|*Cis|Ces|D|H',
        'Aus welchem Land stammte der Komponist Frédéric Chopin?|*Polen|Frankreich|Ungarn|Russland',
        'Welche Tempoangabe bedeutet „sehr schnell“?|*Presto|Largo|Adagio|Andante',
        'Welche Band veröffentlichte das Album „The Dark Side of the Moon“?|*Pink Floyd|The Rolling Stones|Led Zeppelin|The Who',
        '#In welchem Jahr starb Wolfgang Amadeus Mozart?|1791|'
      ]
    },
    essen: {
      k: [
        'Welche Farbe hat eine reife Banane?|*Gelb|Blau|Lila|Schwarz',
        'Aus welcher Frucht macht man Apfelsaft?|*Aus Äpfeln|Aus Birnen|Aus Kirschen',
        'Woraus wird Butter gemacht?|*Aus Milch|Aus Wasser|Aus Mehl',
        'Welches orange Gemüse mögen Hasen?|*Karotte|Gurke|Tomate',
        'Woraus wird Popcorn gemacht?|*Aus Mais|Aus Reis|Aus Kartoffeln',
        'Welche Frucht ist außen grün und innen rot mit schwarzen Kernen?|*Wassermelone|Kiwi|Zitrone',
        'Wie schmeckt eine Zitrone?|*Sauer|Süß|Scharf',
        'Woraus macht man Pommes?|*Aus Kartoffeln|Aus Äpfeln|Aus Bananen',
        'Wo kauft man frische Brötchen?|*In der Bäckerei|In der Apotheke|Im Kino',
        'Was isst man oft zu Pommes?|*Ketchup|Honig|Marmelade'
      ],
      l: [
        'Aus welchem Land kommt die Pizza ursprünglich?|*Italien|Frankreich|Spanien|Griechenland',
        'Woraus wird Schokolade hergestellt?|*Aus Kakaobohnen|Aus Kaffeebohnen|Aus Erdnüssen|Aus Weizen',
        'Aus welchem Land kommt Sushi?|*Japan|China|Thailand|Korea',
        'Woraus wird Tofu hergestellt?|*Aus Sojabohnen|Aus Ziegenmilch|Aus Pilzen|Aus Fisch',
        'Was ist die Hauptzutat von Guacamole?|*Avocado|Gurke|Erbsen|Spinat',
        'Was ist ein Croissant?|*Ein Gebäck|Ein Käse|Eine Suppe|Ein Getränk',
        'Welche Nüsse stecken typischerweise in Nuss-Nougat-Creme?|*Haselnüsse|Walnüsse|Erdnüsse|Paranüsse',
        'Welche dieser Früchte wächst an Palmen?|*Kokosnuss|Apfel|Erdbeere|Kirsche',
        'Wie heißen die langen, dünnen Nudeln aus Italien?|*Spaghetti|Penne|Farfalle|Ravioli',
        'Welches Gewürz ist rot und scharf?|*Chili|Zimt|Vanille|Muskat'
      ],
      m: [
        'Aus welchem Land kommt die Paella?|*Spanien|Italien|Portugal|Mexiko',
        'Was ist Mozzarella?|*Ein Käse|Eine Wurst|Eine Nudelsorte|Ein Kuchen',
        'Welches Vitamin steckt besonders in Zitrusfrüchten?|*Vitamin C|Vitamin D|Vitamin B12|Vitamin K',
        'Was ist die Hauptzutat von Hummus?|*Kichererbsen|Linsen|Bohnen|Erbsen',
        'Aus welcher Pflanze wird in Deutschland meist Zucker gewonnen?|*Zuckerrübe|Zuckerrohr|Mais|Kartoffel',
        'Aus welchem Land kommen Baguette und Crêpes?|*Frankreich|Belgien|Italien|Österreich',
        'Wie heißt das italienische Kaffeegetränk mit viel Milchschaum?|*Cappuccino|Espresso|Ristretto|Americano',
        'Was ist Sauerkraut?|*Vergorener Weißkohl|Eingelegte Gurken|Gekochter Rotkohl|Spinatsalat',
        'Aus welchem Land kommt der Gouda?|*Niederlande|Schweiz|Frankreich|Dänemark',
        'Welche dieser Lebensmittel sind Hülsenfrüchte? (mehrere richtig)|*Linsen|*Erbsen|*Bohnen|Kartoffeln|Reis',
        '#Bei wie viel Grad Celsius beginnt Schokolade ungefähr zu schmelzen?|34|°C'
      ],
      s: [
        'Welche dieser Früchte ist botanisch gesehen eine Beere?|*Banane|Erdbeere|Himbeere|Kirsche',
        'Woraus wird das Gewürz Safran gewonnen?|*Aus Krokusblüten|Aus Rosenblättern|Aus Baumrinde|Aus Samenkapseln',
        'Aus welchem Land stammt der Käse „Roquefort“?|*Frankreich|Italien|Spanien|Schweiz',
        'Was ist „Umami“?|*Eine Geschmacksrichtung|Ein japanisches Messer|Eine Reissorte|Ein Teegetränk',
        'Welches dieser Getreide ist glutenfrei?|*Reis|Weizen|Roggen|Gerste',
        'Wie heißt die japanische Nudelsuppe?|*Ramen|Sushi|Tempura|Sashimi',
        'Aus welchem Land stammt das Gericht Gulasch ursprünglich?|*Ungarn|Österreich|Tschechien|Polen',
        'Was gehört in ein klassisches „Pesto alla Genovese“?|*Basilikum, Pinienkerne, Parmesan, Olivenöl|Tomaten und Knoblauch|Sahne und Speck|Spinat und Ricotta',
        'Wie viele Kilokalorien hat 1 Gramm Fett ungefähr?|*9|4|2|15',
        'Welche Kaffeebohnensorte ist weltweit am weitesten verbreitet?|*Arabica|Robusta|Liberica|Excelsa',
        '#Wie viele Liter Milch braucht man ungefähr für 1 kg Hartkäse?|10|Liter'
      ]
    },
    engl: {
      k: [
        'Was heißt „Hund“ auf Englisch?|*dog|cat|duck',
        'Was heißt „Katze“ auf Englisch?|*cat|cow|car',
        'Was heißt „rot“ auf Englisch?|*red|blue|green',
        'Was heißt „Haus“ auf Englisch?|*house|mouse|horse',
        'Was bedeutet „apple“ auf Deutsch?|*Apfel|Birne|Banane',
        'Was bedeutet „yellow“ auf Deutsch?|*Gelb|Grün|Blau',
        'Wie zählt man auf Englisch bis drei?|*one, two, three|uno, dos, tres|un, deux, trois',
        'Was bedeutet „sun“ auf Deutsch?|*Sonne|Mond|Stern',
        'Was heißt „Mama“ auf Englisch?|*mum|dad|sister',
        'Was bedeutet „fish“ auf Deutsch?|*Fisch|Vogel|Frosch',
        'Wie sagt man „Hallo“ auf Englisch?|*hello|bye|thanks'
      ],
      l: [
        'Was heißt „Schule“ auf Englisch?|*school|church|shop|street',
        'Was bedeutet „kitchen“ auf Deutsch?|*Küche|Kirche|Kissen|Kuchen',
        'Was heißt „Montag“ auf Englisch?|*Monday|Sunday|Tuesday|Friday',
        'Was bedeutet „bread“ auf Deutsch?|*Brot|Bart|Braten|Brett',
        'Was heißt „Schmetterling“ auf Englisch?|*butterfly|dragonfly|ladybird|bee',
        'Was bedeutet „thirsty“ auf Deutsch?|*durstig|dreißig|hungrig|müde',
        'Was heißt „Fahrrad“ auf Englisch?|*bike|car|bus|train',
        'Was bedeutet „weather“ auf Deutsch?|*Wetter|Wasser|Weg|Winter',
        'Was heißt „Geburtstag“ auf Englisch?|*birthday|holiday|weekday|party',
        'Was bedeutet „to sleep“ auf Deutsch?|*schlafen|schleichen|spielen|springen',
        'Was heißt „Danke“ auf Englisch?|*thank you|please|sorry|welcome'
      ],
      m: [
        'Was bedeutet „to borrow“ auf Deutsch?|*sich etwas ausleihen|verkaufen|kaufen|zurückgeben',
        'Was heißt „Zahnarzt“ auf Englisch?|*dentist|doctor|nurse|surgeon',
        'Was bedeutet „to become“ auf Deutsch?|*werden|bekommen|bleiben|beginnen',
        'Was heißt „Handy“ auf (britischem) Englisch?|*mobile phone|handy|cellar|smartwatch',
        'Was bedeutet „library“ auf Deutsch?|*Bibliothek|Buchhandlung|Labor|Lieferung',
        'Was heißt „Wohnzimmer“ auf Englisch?|*living room|bedroom|bathroom|dining room',
        'Was bedeutet „actually“ auf Deutsch?|*eigentlich, tatsächlich|aktuell|sofort|vielleicht',
        'Wie lautet die Vergangenheitsform (simple past) von „to go“?|*went|goed|gone|wented',
        'Was heißt „Kühlschrank“ auf Englisch?|*fridge|freezer|oven|cupboard',
        'Welche Wörter bedeuten „groß“? (mehrere richtig)|*big|*large|small|thin',
        'Was bedeutet „to remember“ auf Deutsch?|*sich erinnern|vergessen|wiederholen|bemerken'
      ],
      s: [
        'Was bedeutet „eventually“ auf Deutsch?|*schließlich, am Ende|eventuell|sofort|niemals',
        'Was bedeutet das englische Wort „gift“ auf Deutsch?|*Geschenk|Gift|Gabel|Geld',
        'Was heißt „Eichhörnchen“ auf Englisch?|*squirrel|hedgehog|beaver|otter',
        'Was bedeutet „sensible“ auf Deutsch?|*vernünftig|sensibel|empfindlich|traurig',
        'Was heißt „Verantwortung“ auf Englisch?|*responsibility|reliability|requirement|reputation',
        'Wie lautet die Vergangenheitsform (simple past) von „to catch“?|*caught|catched|catcht|cought',
        'Was bedeutet „to persuade“ auf Deutsch?|*überzeugen|verfolgen|verursachen|vermeiden',
        'Was heißt „Glühbirne“ auf Englisch?|*light bulb|glow pear|lamp shade|flashlight',
        'Was bedeutet „thorough“ auf Deutsch?|*gründlich|durch|obwohl|dünn',
        'Was heißt „sich beschweren“ auf Englisch?|*to complain|to explain|to compliment|to comply',
        'Was bedeutet „nevertheless“ auf Deutsch?|*trotzdem|niemals|außerdem|deshalb'
      ]
    }
  }
};
