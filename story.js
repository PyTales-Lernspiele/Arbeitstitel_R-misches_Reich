// Findings are written only after the player has taken the corresponding action.
export const evidence = {
  counts: {
    title: 'Zwölf am Schiff, neun im Speicher',
    text: 'Felix meldet zwölf Modii für Sabina beim Entladen. Naso bestätigt neun bei der Annahme im Speicher. Auf beiden Tafeln steht der Name deiner Mutter.',
    where: 'Portus · Kai',
  },
  tracks: {
    title: 'Eine Spur biegt ab',
    text: 'Vor dem Speichertor biegen tiefe Karrenspuren auf den Mühlenweg ab. Im Staub zwischen den Rillen liegen Weizenkörner.',
    where: 'Portus · Zufahrt',
  },
  cord: {
    title: 'Die Schnur mit drei Knoten',
    text: 'An der Rampe hängt ein ausgefranster roter Faden mit drei Knoten. Ein Ende ist gerissen. Am Brotkorb der Frühschicht hast du gestern dieselben drei Knoten gelöst.',
    where: 'Portus · Laderampe',
  },
  rim: {
    title: 'Zwei Gefäße, gleicher Inhalt',
    text: 'Bis zum Rand gefüllt fasst das Maß vom Schiff ebenso viel wie das aus dem Speicher. Die Höhe der Füllung kann trotzdem verschieden sein.',
    where: 'Portus · Messplatz',
  },
  level: {
    title: 'Die Probe am Rand',
    text: 'Im Versuch fassen beide gestrichen vollen Maße je sechzehn Sextarii. Mit einer anderen Füllhöhe ändert sich die Kornmenge.',
    where: 'Portus · Maßprobe',
  },
  sealShip: {
    title: 'Felix’ Siegel bei der Zwölf',
    text: 'Felix hat zwölf gestrichene Maße für Sabina eigenhändig über die Bordkante gegeben. Für diese Aussage hat er seinen Ring ins Wachs gedrückt.',
    where: 'Portus · An Deck',
  },
  handoff: {
    title: 'Die Fahrt des Karrens',
    text: 'Tertius bestätigt mit seinem Namen, dass er an der Planke drei gestrichene Maße aus Felix’ Partie für Sabina übernommen hat. Er fuhr am Speichertor vorbei bis zu Sabinas Mühlstein in Ostia und lud sie dort ab.',
    where: 'Portus · Neben der Flussbarke',
  },
  orderShip: {
    title: 'Der Eintrag unter dem Lohn',
    text: 'Der Aufseher hat auf der Lohntafel seinen Auftrag besiegelt. Er ließ Sabinas Korn zur Mühle fahren, damit ihre Backstube für die Frühschicht buk. Der Ersatz für das Korn steht noch aus.',
    where: 'Portus · Lohnbank am Anleger',
  },
  sherd: {
    title: 'Die Scherbe in der Türfuge',
    text: 'In den Ton sind drei Striche und das Wort „Mühle“ geritzt. Es fehlen Empfänger und Empfangszeichen.',
    where: 'Portus · Speicher',
  },
  delivery: {
    title: 'Primas Eintrag am Mühlstein',
    text: 'Prima saß beim Ausmessen auf dem Karren. Sie sah drei gestrichene Maße aus Sabinas Schiffspartie aufladen, fuhr am Speicher vorbei mit nach Ostia und bestätigte die drei beim Abladen an Sabinas Mühle auf ihrer Tafel.',
    where: 'Ostia · Mühle',
  },
  orderOven: {
    title: 'Das Zeichen am Brotkorb',
    text: 'Der Auftrag des Aufsehers verlangt Brot für die Frühschicht aus Sabinas Lieferung. Sein Zeichen am Abholkorb stimmt mit dem auf Sabinas Ausfertigung überein. Für den Kornersatz ist die Zeile noch leer.',
    where: 'Ostia · Backstube',
  },
};

export const scenes = {
  ship1: {
    place: 'Portus · An Deck',
    title: 'Der letzte Korb',
    art: 1,
    alt: 'Am Kai hält eine Schreiberin neben einem Getreidemaß den Griffel bereit.',
    paragraphs: [
      'Felix schiebt dir seinen Schemel hin. Von hier oben siehst du die ganze Planke. Hinter einem Stapel Taue verschwindet sie. „Als der letzte Korb von Bord war, habe ich den Deckel auf die Zwölf geklappt“, sagt er. „Da stand ich noch hier.“',
      'Dama, sein versklavter Helfer, zieht einen Splitter aus seiner Hand. Unter der Planke hat einer seinen Namen gerufen. „Da unten fragt gleich jemand, wer das Korn genommen hat, {name}. Wenn du mich vor allen fragst, kann ich dann noch schweigen?“ Felix dreht seinen Siegelring um den Finger.',
    ],
    choices: [
      {
        label: 'Felix seine Zwölf besiegeln lassen',
        gives: ['sealShip'], to: 'ship2',
        result: 'Du hältst Felix das Wachs hin. Er streicht mit der Hand über den Rand des Maßes, wie beim Löschen, und drückt seinen Ring neben die Zwölf. „Bis hierher“, sagt er und tippt auf die Bordkante. Dama lässt du die Hand verbinden.',
      },
      {
        label: 'Dama unter vier Augen sprechen',
        flag: 'damaPrivate', to: 'ship2',
        result: 'Du führst Dama hinter das Segel und klappst die Tafel zu. „Darf ich dich allein fragen?“ Er nickt. „Ich hab einen Sack von der Planke auf einen Karren rutschen sehen. Der Fahrer kommt wegen seines Lohns zurück. Wart bei der Barke. Was er geladen hatte, frag ihn selbst.“ Du versprichst Dama, seinen Namen für dich zu behalten.',
      },
    ],
  },
  ship2: {
    place: 'Portus · Neben der Flussbarke',
    title: 'Wasser über den Strichen',
    art: 6,
    alt: 'Eine Schreiberin steht beim Tauwerk der am Kai festgemachten Schiffe.',
    paragraphs: [
      'Zu spät. Ein Junge hat das Brett am Fuß der Planke schon abgescheuert. Graues Wasser tropft in die Barke. Hier haben die Träger ihre Fahrten mit Kreide angestrichen. Du hebst das Brett gegen die Sonne. Nichts.',
      s => s.flags.includes('damaPrivate')
        ? 'Dama hat recht behalten. Zwischen zwei Trägern schiebt sich ein Mann an die Lohnbank. Ein Rad seines leeren Karrens singt bei jeder Umdrehung. „Tertius!“, ruft der Aufseher. Der Mann dreht sich um.'
        : 'Dama kommt mit verbundener Hand die Planke hinab und hebt einem Mann den heruntergefallenen Achsnagel auf. Der Mann schiebt einen leeren Karren an die Lohnbank. „Tertius!“, ruft der Aufseher. Der Mann dreht sich um.',
      'Das Tau der Barke spannt sich. Tertius will bezahlt werden, bevor sie ablegt. Einen Augenblick lang steht er noch allein. Dann sieht er deinen Griffel.',
    ],
    choices: [
      {
        label: 'Tertius seine Fahrt erzählen und bezeugen lassen',
        gives: ['handoff'], to: 'ship3',
        result: '„Drei. Felix strich sie am Rand ab. Sabinas Kerbe stand am Sack. Ich bin vor dem Speichertor abgebogen und habe bei ihrem Mahlstein in Ostia abgeladen.“ Du liest Tertius jeden Satz vor. Er setzt sein Zeichen darunter. Als du fragst, wem die Brote gehören, zuckt er die Schultern. „Ich fahre Korn.“',
      },
      {
        label: 'Ihm den Platz in der Lohnschlange lassen',
        flag: 'carterFirst', to: 'ship3',
        result: 'Du trittst zurück. Tertius schließt die Hand um seinen Lohn. Gleich darauf nimmt ihn ein Kaufmann für die nächste Fahrt mit. Die ausgewaschenen Striche lässt du aus deiner Abschrift heraus.',
      },
    ],
  },
  ship3: {
    place: 'Portus · Lohnbank am Anleger',
    title: 'Der Preis einer Zeile',
    art: 4,
    alt: 'Unter der Säulenhalle am Hafen liegen beschriebene Tafeln auf einer Bank.',
    paragraphs: [
      'Auf der Lohnbank liegt ein leeres Brottuch. Der Aufseher faltet es zusammen, ganz sorgfältig, obwohl die Männer hinter ihm drängeln. Auf seinem Geldbrett liegen nur noch kleine Münzen. „Eine für jeden“, sagt er. Eine rollt dir vor die Füße.',
      'Felix pfeift von der Barke her. Der Bootsmann wartet auf deine Abrechnung. Du legst die Münze zurück. Der Aufseher hat eine zweite Tafel unter der ersten. Du kannst ihn bitten, sie hier vor allen aufzuschlagen. Er sieht zu den Männern hinter sich. „Ich zahle erst meine Leute aus.“',
    ],
    choices: [
      {
        label: 'Die Auszahlung abwarten und den Auftrag prüfen',
        gives: ['orderShip'], to: 'board',
        result: 'Unter den Namen steht „Brote, Frühschicht“. Eine rote Schnur mit drei Knoten hält die Blätter zusammen. „Ich hab den Karren schicken lassen. Aus Sabinas Partie. Meine Leute waren seit Mitternacht auf den Beinen. Ich hatte ihnen Brot versprochen. Das Korn wollte ich ersetzen.“ Für den Ersatz fehlt der Eintrag. Der Aufseher nimmt dir den Griffel ab, schreibt die Schuld unter den Lohn und siegelt. Keine Münze kommt zurück aufs Brett.',
      },
      {
        label: 'Die Lohntafel geschlossen lassen',
        flag: 'wagesFirst', to: 'board',
        result: 'Du hilfst, die Bank abzuräumen. Die Männer bekommen den Lohn in die Hand. Der Aufseher schlägt die Tafel zu, und du nimmst allein deine eigene mit zurück zur Barke.',
      },
    ],
  },
  store1: {
    place: 'Portus · Im Speicher',
    title: 'Neun unter dem Dach',
    art: 2,
    alt: 'Vor dem gemauerten Speicher stehen Tragekörbe und ein kleiner Karren.',
    paragraphs: [
      'Nasos Tafel hängt innen am Türpfosten. Um sie abzunehmen, musst du über die Schwelle treten. Draußen ruft jemand nach dir. Bei geschlossener Tür hörst du den Namen, aber schon das zweite Wort geht im Knarren der Riegel unter.',
      '„Hier schreibe ich, {name}“, sagt Naso. „Wer mit einem vollen Sack draußen vorbeigeht, kommt auf meiner Tafel nicht vor.“ In der Fuge des Tors klemmt eine kleine Tonscherbe. Prima winkt vom Wagen deiner Mutter herüber. Sie ist zur zweiten Fahrt gekommen und will zurück nach Ostia.',
    ],
    choices: [
      {
        label: 'Die Scherbe lösen und ins Licht halten',
        gives: ['sherd'], to: 'store2',
        result: 'Unter deinem Fingernagel löst sich der Ton. Drei Striche. Daneben „Mühle“. Wer die Scherbe geritzt hat, steht nirgends. Du schlägst sie in dein Tuch ein und kletterst zu Prima auf den Wagen.',
      },
      {
        label: 'Prima beim Aufladen helfen',
        flag: 'helpPrima', to: 'store2',
        result: 'Der letzte Sack rutscht Prima aus den Armen. Du fängst ihn auf der Schulter ab. Naso zieht das Tor hinter euch zu. Auf dem Wagen rückt Prima ein Stück, damit du sitzen kannst.',
      },
    ],
  },
  store2: {
    place: 'Ostia · Am Mühlstein',
    title: 'Was der Stein übrig lässt',
    art: 3,
    alt: 'In der Backstube steht der Mühlstein neben dem glühenden Ofen.',
    paragraphs: [
      'In Ostia läuft euch der Nachbarjunge entgegen. Du willst den ersten Sack des Morgens sehen. Sabina hält dir ihre Hand hin. Mehl bis unter die Fingernägel. Das Korn ist gemahlen, der Sack ausgeschüttelt, der erste Teig längst im Ofen. Du hattest dir ausgemalt, ein Zeichen am Sack zu finden. Deine Mutter schnippt dir ein Mehlstäubchen von der Nase.',
      s => s.flags.includes('helpPrima')
        ? '„Lass die Schulter sehen“, sagt Prima. Wo der Sack dich getroffen hat, sitzt eine rote Strieme. Prima legt ein kühles Tuch darauf und zeigt auf den Sitz ihres Wagens. Dort steckt ihr Klapptäfelchen. Im Hof scheppert der Ofenschieber.'
        : 'Prima klappt den Sitz auf, auf dem ihr nach Ostia gefahren seid. Im Holzfach steckt ihr kleines Täfelchen. „Ich war auf der ersten Fahrt dabei.“ Im Hof scheppert der Ofenschieber. Sabina ruft nach einer zweiten Hand.',
    ],
    choices: [
      {
        label: 'Mit Prima die erste Fahrt nachzeichnen',
        gives: ['delivery'], to: 'store3',
        result: 'Prima legt deine Hand auf die erste Zeile. „Hier. Ich saß schon auf dem Karren, als drei gestrichene Maße aus der Partie deiner Mutter kamen. Am Speichertor sind wir vorbeigefahren. Ausgeladen haben wir hier.“ Drei Striche, Sabinas Kerbe und Primas Empfangszeichen. Du schreibst sie ab. Prima liest mit dem Finger nach.',
      },
      {
        label: 'Den Ofenschieber für deine Mutter nehmen',
        flag: 'savedLoaf', to: 'store3',
        result: 'Einem Laib wird die Unterseite schon schwarz. Du ziehst ihn an den Ofenmund. „Gerade noch“, sagt Sabina. Prima spült sich den Staub von den Armen. Ihr Täfelchen bleibt im Wagen.',
      },
    ],
  },
  store3: {
    place: 'Ostia · Sabinas Backstube',
    title: 'Zwei Reihen Brote',
    art: 8,
    alt: 'Zwei Frauen prüfen die Brote am Arbeitstisch neben dem Ofen.',
    paragraphs: [
      'Die großen Laibe liegen auf dem langen Brett. Daneben eine kurze Reihe kleiner, dicht an dicht. Sabina greift jedes Mal nach einem kleinen und nimmt die Hand wieder weg. „Ich habe sie schon einmal verkauft“, sagt sie. „Wenn ich jetzt dieselben Brote noch einmal verkaufe, wer muss dann mit leeren Händen heim?“',
      'Ein barfüßiger Bote vom Hafen hält einen Korb hin. Sabina hebt den Deckel ihrer Truhe. Darin liegen die Aufträge der Woche. Draußen steigt Prima schon wieder auf den Wagen zum Anleger. Deine Mutter sieht dich an. „Nimmst du den Korb, {name}, oder lege ich die Laibe für später ins Tuch?“',
    ],
    choices: [
      {
        label: 'Das Korbzeichen prüfen und die Brote herausgeben',
        gives: ['orderOven'], flag: 'breadReleased', to: 'board',
        result: 'Am Griff hängen drei Knoten aus roter Wolle und das Tonzeichen des Aufsehers. Dasselbe Zeichen siehst du auf Sabinas Auftrag. „Brot für die Frühschicht. Korn aus Sabinas Lieferung. Ersatz folgt.“ Die Zeile für den Ersatz ist leer. Du hältst beides nebeneinander, schreibst ab und füllst den Korb. Sabina schaut ihm nach. Für diese Reihe kommt heute kein Geld in ihre Truhe. Du steigst zu Prima auf den Wagen zurück nach Portus.',
      },
      {
        label: 'Die kleine Reihe aufheben und mit Prima zurückfahren',
        flag: 'breadHeld', to: 'board',
        result: 'Sabina wickelt die Brote in ein feuchtes Tuch. „Bis heute Abend bleiben sie weich.“ Dem Jungen gibst du einen der großen Laibe aus deinem eigenen Anteil mit. Er klemmt ihn unter den Arm. Am Anleger wartet die Abrechnung.',
      },
    ],
  },
};
