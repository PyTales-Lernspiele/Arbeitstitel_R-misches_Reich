const story = {
  "title": "Der fehlende Modius",
  "subtitle": "Eine Spur aus Korn und Wachs",
  "period": "Portus und Ostia · um 150 n. Chr.",
  "intro": "Am Kai fehlen drei Maße Weizen. Die Schiffer zählen anders als das Lager, und deine Mutter wartet in der Backstube auf ihre Lieferung. Bis das Flussboot ablegt, musst du herausfinden, wo das Korn geblieben ist.",
  "role": "Du bist Livia, die erwachsene Tochter einer freigelassenen Bäckerin. Ein Lagerpächter bezahlt dich dafür, Lieferungen aufzuschreiben. Heute betrifft der Streit auch eure eigene Backstube.",
  "images": [
    "Getreideschiff am Hafen von Portus.",
    "Livia und ein Getreidemesser prüfen die Lieferung am Kai.",
    "Säcke und Tragekörbe im gemauerten Speicher.",
    "Mühle und Ofen in einer römischen Backstube.",
    "Zeugen besprechen eine Wachstafel unter der Säulenhalle.",
    "Ein flaches Flussboot fährt auf dem Tiber."
  ],
  "sources": [
    [
      "Parco archeologico di Ostia antica",
      "Ostia und die Häfen von Claudius und Trajan",
      "https://ostiaantica.cultura.gov.it/",
      "Archäologische Befunde zu Hafenbecken, Speichern, Mühlen und Bäckereien."
    ],
    [
      "University of Southampton",
      "Portus Project",
      "https://www.portusproject.org/",
      "Ausgrabungen und Forschung zum Hafenkomplex und zu seiner Verbindung mit Rom."
    ],
    [
      "Ostia – Harbour City of Ancient Rome",
      "Antike Gebäude und Befunde",
      "https://www.ostia-antica.org/",
      "Unter „Buildings“ finden sich Speicher, Bäckereien und Darstellungen der Getreidemesser."
    ]
  ],
  "scenes": {
    "start": {
      "chapter": 1,
      "place": "Hafenbecken von Portus",
      "title": "Zwölf Maße am Kai",
      "art": 0,
      "text": "Felix, der Schiffer, drückt dir eine Wachstafel in die Hand. Zwölf Modii Weizen für die Backstube deiner Mutter Sabina. Ein Modius ist ein Hohlmaß. Auf der Tafel des Speichers stehen nur neun. Der Rest der Ladung soll auf einem kleineren Boot nach Rom weiterfahren. Wenn es ablegt, wird die Spur kalt.",
      "note": "Große Seeschiffe lieferten in Portus an. Kleinere Schiffe brachten Waren über den Tiber weiter. Hier geht es um einen privaten Auftrag neben der staatlich organisierten Versorgung.",
      "choices": [
        {
          "label": "Mit Felix auf dem Schiff nachzählen",
          "result": "Felix lässt das Tau noch einmal festmachen. Er zeigt dir, welche Körbe beim Löschen der Ladung benutzt wurden.",
          "target": "schiff"
        },
        {
          "label": "Die Annahme im Speicher prüfen",
          "result": "Du kopierst beide Zahlen in dein Wachs. Der Speicherverwalter Naso muss dir zeigen, wer die Neun eingetragen hat.",
          "target": "speicher"
        }
      ],
      "recalls": {}
    },
    "schiff": {
      "chapter": 2,
      "place": "An der Schiffswand",
      "title": "Der letzte Korb",
      "art": 1,
      "text": "Felix hat zwölf gefüllte Maße abgesetzt. Sein Helfer Dama erinnert sich an drei, die ein Träger vor dem Speicher zur Seite nahm. „Für die Frühschicht“, hieß es. Dama ist versklavt. Wenn du seinen Namen weitergibst, kann er sich einer Befragung kaum entziehen.",
      "note": "Versklavte Menschen arbeiteten unter anderem an Häfen, in Haushalten und im Handwerk. Ihre Handlungsmöglichkeiten und ihr rechtlicher Schutz waren stark eingeschränkt.",
      "choices": [
        {
          "label": "Felix für die Zahl einstehen lassen",
          "result": "Felix drückt seinen Ring ins Wachs. Jetzt steht der Schiffer für die zwölf Maße ein. Damas Name bleibt auf dem Schiff.",
          "target": "muehle"
        },
        {
          "label": "Mit Damas Einverständnis den Träger suchen",
          "result": "Dama zeigt dir den Mann mit dem leeren Karren. Er bestätigt den Weg der drei Maße bis vor die Mühle. Du schreibst den Ort auf.",
          "target": "muehle"
        }
      ],
      "recalls": {}
    },
    "speicher": {
      "chapter": 2,
      "place": "Im Speicher",
      "title": "Neun unter dem Dach",
      "art": 2,
      "text": "Naso lässt dich im Gang nachzählen. Neun Maße sind tatsächlich im Lager angekommen. Auf einer alten Scherbe findest du eine kurze Nachricht. Drei Maße seien auf dem Weg zur Mühle, steht dort. Kein Name, kein Siegel. Naso will die Scherbe wegwerfen, weil sie kein Beleg sei.",
      "note": "Getreide wurde gemessen, transportiert und getrennt verbucht. Geschäftliche Notizen konnten auf vergänglichem Material stehen. Figuren und Lieferpapiere sind für das Spiel erfunden.",
      "choices": [
        {
          "label": "Die Scherbe als Spur mitnehmen",
          "result": "Du wickelst die Scherbe in ein Tuch. Sie beweist noch keine Übergabe, nennt aber genau die fehlende Menge.",
          "target": "muehle"
        },
        {
          "label": "Die neun Maße mit Naso neu bestätigen",
          "result": "Naso besiegelt die Zahl, für die er selbst einstehen kann. Die Spur zur Mühle musst du ohne die Scherbe verfolgen.",
          "target": "muehle"
        }
      ],
      "recalls": {}
    },
    "muehle": {
      "chapter": 3,
      "place": "An der Mühle von Ostia",
      "title": "Mehl vor Sonnenaufgang",
      "art": 3,
      "text": "Am Mühlstein schüttelt Sabina ihren Mehlsack aus. „Drei Maße waren schon da, als ich kam. Für die Leute vom Kai, sagte der Träger.“ Das Getreide wurde gemahlen; einzelne Körner kannst du nicht mehr zuordnen. Die Brote sollen heute an die Träger gehen. Wer hat diese zweite Bestellung bezahlt?",
      "note": "Bäckereien in Ostia konnten Mühlen und Öfen in einem Betrieb vereinen. Die Stadt am Tiber blieb mit dem Hafen von Portus eng verbunden.",
      "choices": [
        {
          "label": "Bei der Auszahlung der Träger nachfragen",
          "result": "Sabina legt das Brot beiseite. Du folgst den Trägern zur Auszahlung, um ihren Auftraggeber zu finden.",
          "target": "lohn"
        },
        {
          "label": "Den Auftrag in der Backstube nachrechnen",
          "result": "Sabina räumt dir den Tisch frei. Zusammen trennt ihr ihre eigene Bestellung von dem Mehl für die Frühschicht.",
          "target": "ofen"
        }
      ],
      "recalls": {
        "schiff:0": "Felix hat zwölf besiegelt. Nun brauchst du jemanden, der die drei außerhalb des Speichers gesehen hat.",
        "schiff:1": "Die Aussage des Trägers führt dich vom Kai an den Mühlstein.",
        "speicher:0": "Auf der Scherbe stand „zur Mühle“. Du hältst sie neben die Maßschüssel deiner Mutter.",
        "speicher:1": "Mit Nasos Siegel sind neun Maße im Lager sicher. Du suchst am anderen Ende des Lieferwegs nach den übrigen drei."
      }
    },
    "lohn": {
      "chapter": 4,
      "place": "Unter der Säulenhalle",
      "title": "Brot auf der Lohnliste",
      "art": 4,
      "text": "Der Aufseher liest die Namen der bezahlten Träger vor. Neben den Namen hat er Brot vermerkt. „Für die Frühschicht bestellt“, bestätigt er. Die Kasse seiner Gruppe ist fast leer. Er kann heute wenig zahlen oder dir eine Forderung für morgen besiegeln. Sabina braucht Geld für neues Korn.",
      "note": "Berufsgruppen im römischen Hafen schlossen sich in Vereinigungen zusammen. Löhne, Verträge und Zahlungsweisen waren unterschiedlich.",
      "choices": [
        {
          "label": "Eine kleine Zahlung sofort annehmen",
          "result": "Die Münzen reichen für Brennholz. Den Rest hältst du als offene Schuld fest. Der Aufseher geht mit dir zum Speicher.",
          "target": "abgleich"
        },
        {
          "label": "Die ganze Forderung besiegeln lassen",
          "result": "Du bringst Sabina heute kein Geld. Dafür trägt deine Tafel das Siegel des Mannes, der die Brote bestellt hat.",
          "target": "abgleich"
        }
      ],
      "recalls": {}
    },
    "ofen": {
      "chapter": 4,
      "place": "In Sabinas Backstube",
      "title": "Zwei Reihen Brote",
      "art": 3,
      "text": "Sabina legt die Brote in zwei Reihen. Die kleine Reihe sollte zu den Trägern. Ein Junge vom Kai bringt die Bestellung mit dem Zeichen des Aufsehers. Die große Reihe hat Sabina ihrer Kundschaft zugesagt. Gibt sie die kleine Reihe jetzt ab, hat sie nur den Zettel als Sicherheit.",
      "note": "Brot wurde privat hergestellt und verkauft. In der hohen Kaiserzeit bestand die reguläre staatliche Ausgabe an Berechtigte in Rom vor allem aus Getreide.",
      "choices": [
        {
          "label": "Die bestellten Brote gegen Empfangszeichen abgeben",
          "result": "Der Junge nimmt die Brote und bringt das Zeichen des Aufsehers zurück. Damit ist der Empfang belegt. Das Geld fehlt noch.",
          "target": "abgleich"
        },
        {
          "label": "Die Brote bis zur Abrechnung zurücklegen",
          "result": "Der Junge läuft ohne Brote zurück. Der Aufseher kommt nun selbst, um seine Bestellung zu bestätigen.",
          "target": "abgleich"
        }
      ],
      "recalls": {}
    },
    "abgleich": {
      "chapter": 5,
      "place": "Zurück am Speicher",
      "title": "Eine Ladung, zwei Empfänger",
      "art": 2,
      "text": "Naso legt zwei Tafeln nebeneinander. Die zwölf Maße sind angekommen. Neun gingen ins Lager, drei gleich zur Mühle. Felix hat die Gesamtmenge gemeldet, Naso nur seine Annahme. Sabina sollte aber zwölf für ihre eigenen Kunden bekommen. Die Bestellung der Träger muss separat bezahlt oder durch Korn ersetzt werden.",
      "note": "Eine Abweichung zwischen Belegen beweist noch keinen Diebstahl. Entscheidend ist hier, an welcher Station und für welchen Empfänger gezählt wurde.",
      "choices": [
        {
          "label": "Für Ersatz aus der privaten Reserve verhandeln",
          "result": "Naso zeigt dir drei freie Maße im Nebenraum. Er würde sie abgeben, wenn jemand für den Preis bürgt.",
          "target": "anleger"
        },
        {
          "label": "Mit den Auftraggebern eine Frist aushandeln",
          "result": "Der Aufseher bietet an, die drei fehlenden Maße mit der nächsten Lieferung zu ersetzen. Felix wartet am Anleger auf eure Entscheidung.",
          "target": "frist"
        }
      ],
      "recalls": {
        "lohn:0": "Du legst die erhaltenen Münzen und den offenen Restbetrag vor Naso hin.",
        "lohn:1": "Das Siegel auf deiner Forderung erklärt, wer die kleine Bestellung bezahlen muss.",
        "ofen:0": "Das Empfangszeichen belegt, dass die Träger ihr Brot bekommen haben.",
        "ofen:1": "Der Aufseher steht jetzt selbst vor Naso. Sabinas kleine Reihe Brot wartet noch."
      }
    },
    "anleger": {
      "chapter": 6,
      "place": "Vor dem Flussboot",
      "title": "Wer trägt den Preis?",
      "art": 5,
      "text": "Das Boot nach Rom löst bald die Leinen. Seine Ladung gehört anderen Empfängern und bleibt an Bord. Nasos Reserve liegt noch an Land. Sabina könnte sie mit einer Bürgschaft bekommen. Felix bietet stattdessen eine günstige Mitnahme auf der nächsten Fahrt an. Sie kostet euch einen Backtag.",
      "note": "Seetransport, Lagerung und Fahrt flussaufwärts waren unterschiedliche Geschäfte. Die Verantwortung wechselte bei jeder Übergabe.",
      "choices": [
        {
          "label": "Für die Reserve bürgen",
          "result": "Du setzt deinen Namen unter den Preis der Reserve. Sabina bekommt heute drei Maße. Bis die Träger bezahlt haben, haftest du mit.",
          "target": "ende-heute"
        },
        {
          "label": "Die nächste Fahrt annehmen",
          "result": "Felix schreibt die drei Maße als ersten Posten auf seine nächste Tafel. Sabina kann heute weniger an ihre Kunden verkaufen.",
          "target": "ende-morgen"
        }
      ],
      "recalls": {}
    },
    "frist": {
      "chapter": 6,
      "place": "Am Anleger",
      "title": "Eine Frist unter Zeugen",
      "art": 5,
      "text": "Felix steht schon an der Leine. Er kann die drei Maße bei seiner nächsten Fahrt mitbringen. Der Aufseher wäre auch bereit, heute eine Bürgschaft für Nasos Reserve zu teilen. Sabina rechnet dir vor, was ein Tag weniger Brotverkauf kostet. Jetzt musst du die Abmachung festhalten.",
      "note": "Der Tiber verband die Häfen mit Rom. Wind, Wasserstand und Arbeitsabläufe machten den Verkehr weniger planbar als einen festen Fahrplan.",
      "choices": [
        {
          "label": "Die gemeinsame Bürgschaft festhalten",
          "result": "Ihr bestätigt gemeinsam den Preis für die Reserve. Noch vor der Abfahrt geht das fehlende Korn an Sabina.",
          "target": "ende-heute"
        },
        {
          "label": "Die Nachlieferung bezeugen lassen",
          "result": "Vor Felix und dem Aufseher schreibst du auf, wer Sabina drei Maße schuldet. Das Flussboot kann ablegen.",
          "target": "ende-morgen"
        }
      ],
      "recalls": {}
    }
  },
  "endings": {
    "ende-heute": {
      "title": "Der Ofen bleibt warm",
      "text": "Am Abend zählt Sabina zwölf Maße für ihre Kundschaft. Für das Brot der Träger gibt es einen eigenen Eintrag. Als das Boot nach Rom verschwindet, steht für dich noch eine Rechnung offen. Beim nächsten Mal willst du schon am Kai für jede Teilmenge einen Empfänger vermerken."
    },
    "ende-morgen": {
      "title": "Eine Lücke mit einem Namen",
      "text": "In der Auslage bleibt heute ein Brett leer. Sabina zeigt ihren Kunden die neue Abmachung und verkauft nur, was da ist. Deine Tafel hält fest, wer die drei Maße nachliefern soll. Niemand am Kai wird wegen des Unterschieds zwischen zwölf und neun des Diebstahls beschuldigt."
    }
  },
  "afterword": {
    "schiff:0": "Auf Felix’ Tafel bleibt sein Siegel neben der Zwölf. Damas Name steht in keinem Protokoll.",
    "schiff:1": "Am folgenden Morgen findest du den Träger wieder am Kai. Diesmal nennt er schon beim Abladen den Empfänger.",
    "speicher:0": "Die beschriftete Scherbe dient Sabina als Muster. Nun legt sie für jede getrennte Bestellung eine eigene Notiz an.",
    "speicher:1": "Nasos besiegelte Neun bleibt im Speicherbuch stehen. Daneben vermerkt er die drei Maße, die direkt zur Mühle gingen."
  }
};
