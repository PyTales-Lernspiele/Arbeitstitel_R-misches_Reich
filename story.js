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
    "Ein flaches Flussboot fährt auf dem Tiber.",
    "Eine Schreiberin untersucht ein Tonsiegel am Kai.",
    "Arbeiter bringen Getreide im Speicher unter.",
    "Zwei Bäckerinnen wiegen Brote neben dem Mahlstein.",
    "Zwei Frauen beraten am Tiber über Wachstafeln."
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
    },
    "ende-heute": {
      "chapter": 6,
      "place": "Zwischenkapitel",
      "title": "Der Ofen bleibt warm",
      "art": 5,
      "text": "Am Abend zählt Sabina zwölf Maße für ihre Kundschaft. Für das Brot der Träger gibt es einen eigenen Eintrag. Als das Boot nach Rom verschwindet, steht für dich noch eine Rechnung offen. Beim nächsten Mal willst du schon am Kai für jede Teilmenge einen Empfänger vermerken.",
      "note": "Dieses Zwischenkapitel schließt den ersten Auftrag ab. Die Personen und deine bisherigen Entscheidungen begleiten den nächsten Abschnitt.",
      "choices": [
        {
          "label": "Den nächsten Auftrag annehmen",
          "result": "Das zweite Schiff",
          "target": "weg-0"
        }
      ],
      "recalls": {}
    },
    "ende-morgen": {
      "chapter": 6,
      "place": "Zwischenkapitel",
      "title": "Eine Lücke mit einem Namen",
      "art": 5,
      "text": "In der Auslage bleibt heute ein Brett leer. Sabina zeigt ihren Kunden die neue Abmachung und verkauft nur, was da ist. Deine Tafel hält fest, wer die drei Maße nachliefern soll. Niemand am Kai wird wegen des Unterschieds zwischen zwölf und neun des Diebstahls beschuldigt.",
      "note": "Dieses Zwischenkapitel schließt den ersten Auftrag ab. Die Personen und deine bisherigen Entscheidungen begleiten den nächsten Abschnitt.",
      "choices": [
        {
          "label": "Den nächsten Auftrag annehmen",
          "result": "Das zweite Schiff",
          "target": "weg-0"
        }
      ],
      "recalls": {}
    },
    "weg-0-0": {
      "chapter": 7,
      "place": "Das zweite Schiff",
      "title": "Den Frachtbrief lesen",
      "art": 6,
      "text": "Der Name des Toten ist deutlich. Darunter hat jemand eine neue Zeile in weicheres Wachs gedrückt. Die beiden Zeilen müssen nicht am selben Tag entstanden sein.",
      "note": "Private Lieferungen und staatliche Versorgung nutzten zum Teil dieselben Häfen. Nicht jede Ladung war Eigentum des Kaisers.",
      "choices": [
        {
          "label": "Die Siegel vergleichen",
          "result": "Felix erkennt sein altes Siegel. Für die spätere Zeile kann er nicht einstehen.",
          "target": "weg-1"
        },
        {
          "label": "Beide Zeilen abschreiben",
          "result": "Du trägst die unterschiedlichen Angaben zu Sabina, ehe jemand die Tafel glättet.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "weg-0-1": {
      "chapter": 7,
      "place": "Das zweite Schiff",
      "title": "Die Wartenden ansprechen",
      "art": 6,
      "text": "Ein Vertreter der Erben und ein Händler halten je eine Hälfte eines gebrochenen Zeichens. Keiner will dem anderen seine Hälfte reichen.",
      "note": "Private Lieferungen und staatliche Versorgung nutzten zum Teil dieselben Häfen. Nicht jede Ladung war Eigentum des Kaisers.",
      "choices": [
        {
          "label": "Getrennte Aussagen aufnehmen",
          "result": "Beide nennen denselben Ort, aber verschiedene Tage der Übergabe.",
          "target": "weg-1"
        },
        {
          "label": "Felix als Zeugen dazuholen",
          "result": "Vor dem Schiffer geben beide zu, dass sie die Ladung noch nie selbst gesehen haben.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "weg-0": {
      "chapter": 7,
      "place": "Portus und Ostia",
      "title": "Das zweite Schiff",
      "art": 6,
      "text": "Ein Monat ist vergangen. Am Morgen bringt Felix eine geknickte Wachstafel aus Portus. Der Käufer seiner nächsten Ladung ist gestorben. Zwei Männer verlangen denselben Weizen. Sabina kann erst backen, wenn geklärt ist, wem sie das Mehl bezahlen soll.",
      "note": "Private Lieferungen und staatliche Versorgung nutzten zum Teil dieselben Häfen. Nicht jede Ladung war Eigentum des Kaisers.",
      "choices": [
        {
          "label": "Den Frachtbrief lesen",
          "result": "",
          "target": "weg-0-0",
          "immediate": true
        },
        {
          "label": "Die Wartenden ansprechen",
          "result": "",
          "target": "weg-0-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 8,
      "place": "Der Zeuge ohne Zahl",
      "title": "Den Korb des Trägers suchen",
      "art": 1,
      "text": "Der Korb ist größer als das hölzerne Maß. Ein voller Korb kann also mehr als einen Modius enthalten.",
      "note": "Ein Modius war ein Volumenmaß. Die Zahl der Transporte und die Menge des Getreides waren verschiedene Größen.",
      "choices": [
        {
          "label": "Beide Gefäße vergleichen",
          "result": "Deine Rechnung trennt Korbgänge von gemessenen Einheiten.",
          "target": "weg-2"
        },
        {
          "label": "Den Wächter nochmals fragen",
          "result": "Er bestätigt nur die Zahl der Wege und ist erleichtert, nichts anderes bezeugen zu müssen.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 8,
      "place": "Der Zeuge ohne Zahl",
      "title": "Die Wörter auf der Tafel prüfen",
      "art": 1,
      "text": "Das Zeichen für die Menge steht hinter dem Namen des Empfängers. Der nächste Eintrag nennt nur die Fuhre.",
      "note": "Ein Modius war ein Volumenmaß. Die Zahl der Transporte und die Menge des Getreides waren verschiedene Größen.",
      "choices": [
        {
          "label": "Die Spalten neu ordnen",
          "result": "Jeder spätere Leser kann sehen, wo eine Mengenangabe fehlt.",
          "target": "weg-2"
        },
        {
          "label": "Den leeren Platz kennzeichnen",
          "result": "Die Lücke lässt sich nicht mehr unbemerkt mit einer Schätzung füllen.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 8,
      "place": "Portus und Ostia",
      "title": "Der Zeuge ohne Zahl",
      "art": 1,
      "text": "Noch bevor du dich zwischen Naso und Sabina entscheidest, bringt ein Bote die Aussage des Wächters. Er sah volle Körbe, kannte aber ihr Maß nicht. Felix möchte trotzdem eine genaue Zahl auf deiner Tafel sehen.",
      "note": "Ein Modius war ein Volumenmaß. Die Zahl der Transporte und die Menge des Getreides waren verschiedene Größen.",
      "choices": [
        {
          "label": "Den Korb des Trägers suchen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Wörter auf der Tafel prüfen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 9,
      "place": "Zwei Aufträge",
      "title": "In Portus für Naso arbeiten",
      "art": 6,
      "text": "Du schläfst bei einer Familie am Hafen. Naso lässt dir die Wahl, was du als Erstes sichern willst.",
      "note": "Arbeit in einem Familienbetrieb und bezahlte Aufgaben im Hafen konnten unmittelbar miteinander konkurrieren.",
      "choices": [
        {
          "label": "Ankunftsliste kopieren",
          "result": "Deine Abschrift bleibt bei dir, wenn das Original ins Kontor geht.",
          "target": "weg-3"
        },
        {
          "label": "Die Träger befragen",
          "result": "Ein Träger merkt sich dein Gesicht und verspricht, dich beim nächsten Umladen zu rufen.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 9,
      "place": "Zwei Aufträge",
      "title": "In Ostia die Backstube halten",
      "art": 6,
      "text": "Die Gesellin Prima hat nur noch Teig für den Morgen. Ihr müsst herausfinden, wie viel Kredit die Kundschaft euch gibt.",
      "note": "Arbeit in einem Familienbetrieb und bezahlte Aufgaben im Hafen konnten unmittelbar miteinander konkurrieren.",
      "choices": [
        {
          "label": "Die Bestellungen sammeln",
          "result": "Unter drei Namen steht ein Brot täglich. Jetzt kennt ihr eure kleinste sichere Menge.",
          "target": "weg-6"
        },
        {
          "label": "Mit Prima den Vorrat messen",
          "result": "Unter der Treppe findet sich ein Rest Gerste. Prima kann ihn beim nächsten Ansatz mitverwenden.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 9,
      "place": "Portus und Ostia",
      "title": "Zwei Aufträge",
      "art": 6,
      "text": "Naso kann dir für drei Markttage Lohn zahlen. Er braucht jemanden, der den Weg der strittigen Ware bis zum Lager verfolgt. Sabina braucht dich in Ostia, weil ihre Kunden inzwischen bei anderen Bäckern anstehen.",
      "note": "Arbeit in einem Familienbetrieb und bezahlte Aufgaben im Hafen konnten unmittelbar miteinander konkurrieren.",
      "choices": [
        {
          "label": "In Portus für Naso arbeiten",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "In Ostia die Backstube halten",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 10,
      "place": "Ein Siegel im Schlamm",
      "title": "Die Fundstelle ansehen",
      "art": 6,
      "text": "Der Schlamm liegt unter mehreren Laufplanken. Von welchem Schiff der Ton fiel, lässt sich vom Ufer nicht sehen.",
      "note": "Siegel konnten eine Öffnung erkennbar machen. Ein loser Abdruck allein bewies weder Inhalt noch Eigentum.",
      "choices": [
        {
          "label": "Den Ort aufzeichnen",
          "result": "Deine Skizze zeigt, warum sich der Fund keinem einzelnen Schiff zuordnen lässt.",
          "target": "weg-4"
        },
        {
          "label": "Den Hafenarbeiter fragen",
          "result": "Er hat gestern drei Schiffe an derselben Stelle gesehen und bestätigt die Unsicherheit.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 10,
      "place": "Ein Siegel im Schlamm",
      "title": "Den Abdruck nachzeichnen",
      "art": 6,
      "text": "Am Rand fehlt ein Stück. Naso kann trotzdem die Form einer Ähre erkennen. Mehrere Händler führen ähnliche Zeichen.",
      "note": "Siegel konnten eine Öffnung erkennbar machen. Ein loser Abdruck allein bewies weder Inhalt noch Eigentum.",
      "choices": [
        {
          "label": "Nur das Sichtbare eintragen",
          "result": "Dein Bild lässt die Lücke frei. Der Händler muss nach einem zweiten Beleg suchen.",
          "target": "weg-4"
        },
        {
          "label": "Vergleichsabdrücke suchen",
          "result": "Im Kontor findest du zwei ähnliche Ringe. Keiner passt vollständig.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 10,
      "place": "Portus und Ostia",
      "title": "Ein Siegel im Schlamm",
      "art": 6,
      "text": "Am inneren Hafenbecken hebt ein Kind einen Tonklumpen auf. Du erkennst einen Abdruck, wie er an verschnürter Ware hängt. Der Erbe möchte ihn sofort haben.",
      "note": "Siegel konnten eine Öffnung erkennbar machen. Ein loser Abdruck allein bewies weder Inhalt noch Eigentum.",
      "choices": [
        {
          "label": "Die Fundstelle ansehen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Den Abdruck nachzeichnen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 11,
      "place": "Ein nasser Fußboden",
      "title": "Das Korn umlagern lassen",
      "art": 7,
      "text": "Ein trockener Raum ist frei. Sein Pächter will festhalten, wessen Ware dort vorläufig liegt.",
      "note": "Speicher nutzten bauliche Maßnahmen gegen Feuchte. Auch gute Gebäude mussten beaufsichtigt werden.",
      "choices": [
        {
          "label": "Unter beiden Namen eintragen",
          "result": "Die Säcke kommen ins Trockene. Die Eigentumsfrage bleibt ausdrücklich offen.",
          "target": "weg-5"
        },
        {
          "label": "Naso für die Verwahrung zeichnen lassen",
          "result": "Naso übernimmt die Lagerkosten und will sie später ersetzt bekommen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 11,
      "place": "Ein nasser Fußboden",
      "title": "Beide Parteien zur Besichtigung holen",
      "art": 7,
      "text": "Der Erbe kneift ein Korn zwischen den Fingern. Er sieht, dass weiteres Warten den Wert seiner möglichen Erbschaft senkt.",
      "note": "Speicher nutzten bauliche Maßnahmen gegen Feuchte. Auch gute Gebäude mussten beaufsichtigt werden.",
      "choices": [
        {
          "label": "Eine gemeinsame Umlagerung vereinbaren",
          "result": "Beide bezahlen einen Träger. Das ist ihre erste gemeinsame Abmachung.",
          "target": "weg-5"
        },
        {
          "label": "Den Schaden vor Zeugen zählen",
          "result": "Du hältst die betroffene Menge fest. Danach geben beide den Weg ins trockene Lager frei.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 11,
      "place": "Portus und Ostia",
      "title": "Ein nasser Fußboden",
      "art": 7,
      "text": "Im Speicher spürst du die Feuchtigkeit unter der Sandale. Zwei Säcke am Rand sind klamm. Die Parteien streiten weiter, während das Korn Schaden nimmt.",
      "note": "Speicher nutzten bauliche Maßnahmen gegen Feuchte. Auch gute Gebäude mussten beaufsichtigt werden.",
      "choices": [
        {
          "label": "Das Korn umlagern lassen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Beide Parteien zur Besichtigung holen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 12,
      "place": "Der letzte Liegetag",
      "title": "Im Lager Platz schaffen",
      "art": 7,
      "text": "Naso kann die Schüttungen getrennt halten, wenn jeder Korb eine eigene Zeile bekommt.",
      "note": "Liegeplätze und Arbeitskräfte standen für viele Schiffe zur Verfügung. Verzögerungen kosteten Geld.",
      "choices": [
        {
          "label": "Selbst am Eingang zählen",
          "result": "Am Abend stimmt deine Summe mit der Zahl der Trägergänge überein.",
          "target": "weg-9"
        },
        {
          "label": "Zwei Zähler vergleichen lassen",
          "result": "Eine Abweichung fällt schon beim vierten Gang auf. Ihr berichtigt sie vor der Abfahrt.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 12,
      "place": "Der letzte Liegetag",
      "title": "Ein Zwischenlager suchen",
      "art": 7,
      "text": "Unter einer offenen Halle ist noch Raum bis zum Sonnenuntergang. Danach muss das Korn weiter.",
      "note": "Liegeplätze und Arbeitskräfte standen für viele Schiffe zur Verfügung. Verzögerungen kosteten Geld.",
      "choices": [
        {
          "label": "Die kurze Frist festhalten",
          "result": "Beide Parteien schicken rechtzeitig Leute. Felix bekommt seinen Liegeplatz frei.",
          "target": "weg-9"
        },
        {
          "label": "Direkt einen Wagen bestellen",
          "result": "Der Wagen kostet Geld, spart aber die zweite Wartezeit am Kai.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 12,
      "place": "Portus und Ostia",
      "title": "Der letzte Liegetag",
      "art": 7,
      "text": "Felix muss den Liegeplatz räumen. Ein Teil der Ware liegt noch an Bord. Die Träger warten auf eine einzige klare Anweisung.",
      "note": "Liegeplätze und Arbeitskräfte standen für viele Schiffe zur Verfügung. Verzögerungen kosteten Geld.",
      "choices": [
        {
          "label": "Im Lager Platz schaffen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Ein Zwischenlager suchen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Deine Skizze zeigt, warum sich der Fund keinem einzelnen Schiff zuordnen lässt.",
        "weg-3-0:1": "Er hat gestern drei Schiffe an derselben Stelle gesehen und bestätigt die Unsicherheit.",
        "weg-3-1:0": "Dein Bild lässt die Lücke frei. Der Händler muss nach einem zweiten Beleg suchen.",
        "weg-3-1:1": "Im Kontor findest du zwei ähnliche Ringe. Keiner passt vollständig."
      }
    },
    "weg-6-0": {
      "chapter": 10,
      "place": "Der leere Ofen",
      "title": "Kleinere Formen berechnen",
      "art": 8,
      "text": "Prima schneidet zwei Muster aus einem Teigling. Eine kleinere Form bleibt für die Nachbarin erschwinglich, wenn die Größe klar zu sehen ist.",
      "note": "Bäckereien mussten Brennstoff, Mehl, Tierarbeit und Arbeitszeit finanzieren. Eine staatliche Getreideberechtigung galt nicht automatisch für alle Einwohner.",
      "choices": [
        {
          "label": "Beide Größen ausstellen",
          "result": "Die Nachbarin entscheidet selbst, welches Brot sie bezahlen kann.",
          "target": "weg-7"
        },
        {
          "label": "Eine Probe abwiegen",
          "result": "Der Eselbesitzer sieht, wie wenig sein Preis euch lässt, und gewährt eine kleine Frist.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 10,
      "place": "Der leere Ofen",
      "title": "Mit einer benachbarten Backstube teilen",
      "art": 8,
      "text": "Der Nachbar hat gerade einen heißen Ofen, aber wenig Kundschaft. Für eine gemeinsame Schicht möchte er einen Anteil.",
      "note": "Bäckereien mussten Brennstoff, Mehl, Tierarbeit und Arbeitszeit finanzieren. Eine staatliche Getreideberechtigung galt nicht automatisch für alle Einwohner.",
      "choices": [
        {
          "label": "Brennstoff gemeinsam kaufen",
          "result": "Ein Fuder reicht für beide Öfen. Die Lieferung wird geteilt.",
          "target": "weg-7"
        },
        {
          "label": "Seinen Ofen gegen Brote nutzen",
          "result": "Deine Backstube spart Holz. Zwei Brote der ersten Reihe gehen zum Nachbarn.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 10,
      "place": "Portus und Ostia",
      "title": "Der leere Ofen",
      "art": 8,
      "text": "Vor dem Laden scharrt ein Esel mit dem Huf. Sein Besitzer hat Mehl aus einer anderen Mühle, verlangt aber einen höheren Preis. Prima warnt, dass eure kleinsten Kunden ihn nicht bezahlen können.",
      "note": "Bäckereien mussten Brennstoff, Mehl, Tierarbeit und Arbeitszeit finanzieren. Eine staatliche Getreideberechtigung galt nicht automatisch für alle Einwohner.",
      "choices": [
        {
          "label": "Kleinere Formen berechnen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Mit einer benachbarten Backstube teilen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 11,
      "place": "Die Bitte des Müllers",
      "title": "Zum Zimmermann gehen",
      "art": 8,
      "text": "Das Stück lässt sich aus einem Rest schneiden. Der Zimmermann braucht die genaue Länge, sonst passt es nicht.",
      "note": "Mahlsteine und Antrieb mussten gewartet werden. Oft arbeiteten Mühlen und Bäckereien eng zusammen.",
      "choices": [
        {
          "label": "Eine Schnur als Maß nehmen",
          "result": "Der Müller hält die Schnur selbst an. Noch am Abend passt das Ersatzstück.",
          "target": "weg-8"
        },
        {
          "label": "Das alte Stück vorzeigen",
          "result": "Die Bruchstelle zeigt dem Zimmermann, wo er stärkeres Holz einsetzen muss.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 11,
      "place": "Die Bitte des Müllers",
      "title": "Die nächste Mahlzeit sichern",
      "art": 8,
      "text": "Prima kann vorübergehend einen anderen Stein benutzen. Dessen Besitzer verlangt einen Anteil des Mehls.",
      "note": "Mahlsteine und Antrieb mussten gewartet werden. Oft arbeiteten Mühlen und Bäckereien eng zusammen.",
      "choices": [
        {
          "label": "Eine kleine Partie ausgeben",
          "result": "Der kleine Sack ist noch am selben Tag zurück. Der größere wartet auf die Reparatur.",
          "target": "weg-8"
        },
        {
          "label": "Einen festen Anteil aushandeln",
          "result": "Du vermeidest Streit um das Mahlgeld. Dafür bekommst du erst morgen einen Termin.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 11,
      "place": "Portus und Ostia",
      "title": "Die Bitte des Müllers",
      "art": 8,
      "text": "Der Müller klopft vor Sonnenaufgang. Seine Mühle braucht ein neues Holzteil. Bis dahin steht das Mahlwerk still. Er fragt, ob Prima ihm einen Handwerker nennen kann.",
      "note": "Mahlsteine und Antrieb mussten gewartet werden. Oft arbeiteten Mühlen und Bäckereien eng zusammen.",
      "choices": [
        {
          "label": "Zum Zimmermann gehen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Die nächste Mahlzeit sichern",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 12,
      "place": "Ein Strich zu viel",
      "title": "Die Witwe besuchen",
      "art": 8,
      "text": "Auf ihrem Tisch liegt noch die Hälfte des Laibs. Sie sagt, ihre Tochter habe am selben Morgen zusätzlich Brot geholt.",
      "note": "Kredit im Alltag hing an nachvollziehbaren Aufzeichnungen und an Vertrauen zwischen Nachbarn.",
      "choices": [
        {
          "label": "Beide getrennt fragen",
          "result": "Die Tochter brachte Brot für eine Nachbarin. Du kannst den zweiten Eintrag zuordnen.",
          "target": "weg-9"
        },
        {
          "label": "Mit ihnen zur Nachbarin gehen",
          "result": "Die Nachbarin erkennt ihre Bestellung und zahlt einen Teil sofort.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 12,
      "place": "Ein Strich zu viel",
      "title": "Die Ausgabe rekonstruieren",
      "art": 8,
      "text": "Prima erinnert sich an zwei Körbe, einen mit einem roten Band. Das Band gehörte dem Nachbarhaus.",
      "note": "Kredit im Alltag hing an nachvollziehbaren Aufzeichnungen und an Vertrauen zwischen Nachbarn.",
      "choices": [
        {
          "label": "Die Korbzeichen notieren",
          "result": "Morgen schreibt ihr Empfänger und Überbringer getrennt auf.",
          "target": "weg-9"
        },
        {
          "label": "Die zweite Schuld vorläufig offenlassen",
          "result": "Niemand muss zweimal zahlen. Du trägst das Risiko bis zur Klärung.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 12,
      "place": "Portus und Ostia",
      "title": "Ein Strich zu viel",
      "art": 8,
      "text": "Beim Schließen zählt Prima die offenen Schulden. Eine Witwe steht zweimal mit derselben Bestellung auf der Tafel. Sabina erinnert sich nur an eine Lieferung.",
      "note": "Kredit im Alltag hing an nachvollziehbaren Aufzeichnungen und an Vertrauen zwischen Nachbarn.",
      "choices": [
        {
          "label": "Die Witwe besuchen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Die Ausgabe rekonstruieren",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Die Nachbarin entscheidet selbst, welches Brot sie bezahlen kann.",
        "weg-6-0:1": "Der Eselbesitzer sieht, wie wenig sein Preis euch lässt, und gewährt eine kleine Frist.",
        "weg-6-1:0": "Ein Fuder reicht für beide Öfen. Die Lieferung wird geteilt.",
        "weg-6-1:1": "Deine Backstube spart Holz. Zwei Brote der ersten Reihe gehen zum Nachbarn."
      }
    },
    "weg-9-0": {
      "chapter": 13,
      "place": "Der Käufer hinter der Zeile",
      "title": "Die Mengen mit ihr aufteilen",
      "art": 9,
      "text": "Sie liest die Zahl laut vor. Einer der Männer verlangt Rundung zu seinen Gunsten.",
      "note": "Viele Geschäfte liefen über Beauftragte. Eigentum, Transport und Verwahrung waren unterschiedliche Fragen.",
      "choices": [
        {
          "label": "Mit dem amtlichen Maß nachmessen",
          "result": "Beide erhalten eine nachprüfbare Menge, selbst wenn ihnen die Teilung missfällt.",
          "target": "weg-10"
        },
        {
          "label": "Einen Rest gesondert verwahren",
          "result": "Der umstrittene Rest bleibt versiegelt. Der große Teil der Lieferung kann weiter.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 13,
      "place": "Der Käufer hinter der Zeile",
      "title": "Die Kosten der Verzögerung klären",
      "art": 9,
      "text": "Der Weizen ist verteilt, doch Lagerlohn und Transport stehen noch aus. Niemand hat sie ursprünglich bestellt.",
      "note": "Viele Geschäfte liefen über Beauftragte. Eigentum, Transport und Verwahrung waren unterschiedliche Fragen.",
      "choices": [
        {
          "label": "Die Quittungen zusammenstellen",
          "result": "Nur belegte Auslagen kommen auf eure Rechnung. Eine Forderung bleibt ungeklärt.",
          "target": "weg-10"
        },
        {
          "label": "Die Beteiligten an einen Tisch holen",
          "result": "Die beiden Käufer teilen die Mehrkosten, um ihre Ware endlich zu erhalten.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 13,
      "place": "Portus und Ostia",
      "title": "Der Käufer hinter der Zeile",
      "art": 9,
      "text": "Im Kontor treffen die beiden Männer wieder aufeinander. Die Tochter des verstorbenen Kunden bringt eine ältere Abrechnung. Ihr Vater hatte einen Teil weiterverkauft. Auf eurer Tafel fehlt genau diese Teilung.",
      "note": "Viele Geschäfte liefen über Beauftragte. Eigentum, Transport und Verwahrung waren unterschiedliche Fragen.",
      "choices": [
        {
          "label": "Die Mengen mit ihr aufteilen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Die Kosten der Verzögerung klären",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Deine Abschrift vom Hafen hält die Ankunft fest. Die neue Abrechnung kann nun eine andere Frage klären – wem die einzelnen Anteile nach der Ankunft gehörten.",
        "weg-2-0:1": "Die Träger konnten dir sagen, wo die Ladung stand. Für das Recht an ihr brauchst du jetzt die Auskunft der Familie des Käufers.",
        "weg-2-1:0": "In Sabinas Bestellliste bedeuteten zwei Namen manchmal zwei verschiedene Empfänger. Als die Tochter die ältere Abrechnung bringt, suchst du nach genau dieser Unterscheidung.",
        "weg-2-1:1": "Du hast mit Prima den wirklichen Vorrat abgemessen. Gerade deshalb fällt dir auf, dass ein Anteil in einer Rechnung keine zweite Ladung im Lager erzeugt."
      }
    },
    "weg-10-0": {
      "chapter": 14,
      "place": "Ein Brief aus Rom",
      "title": "Die Lieferzeit erklären",
      "art": 9,
      "text": "Du kennst die Abfahrt, aber nicht Strömung und Wartezeit am Ziel. Der Bäcker braucht wenigstens einen Rahmen.",
      "note": "Transport auf dem Tiber verband Rom mit seinem Seehafen. Nachrichten und Ware konnten unterschiedliche Wege und Geschwindigkeiten haben.",
      "choices": [
        {
          "label": "Den frühesten Termin nennen",
          "result": "Er hält eine kleine Reserve für den Fall einer Verspätung zurück.",
          "target": "weg-11"
        },
        {
          "label": "Die nächste Bestätigung verabreden",
          "result": "Ein Schiffer soll die Nachricht nach der ersten Etappe erneuern.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 14,
      "place": "Ein Brief aus Rom",
      "title": "Einen Ersatz vorschlagen",
      "art": 9,
      "text": "Ein Kaufmann in Rom könnte dem Bäcker Korn vorstrecken. Seine Ware hat einen anderen Preis als eure.",
      "note": "Transport auf dem Tiber verband Rom mit seinem Seehafen. Nachrichten und Ware konnten unterschiedliche Wege und Geschwindigkeiten haben.",
      "choices": [
        {
          "label": "Die Zusatzkosten offen nennen",
          "result": "Der Bäcker kann den Vorschlag ablehnen, ohne eine versteckte Schuld einzugehen.",
          "target": "weg-11"
        },
        {
          "label": "Nur die Bezugsadresse geben",
          "result": "Ob ein Vertrag zustande kommt, entscheiden die Menschen vor Ort.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 14,
      "place": "Ein Brief aus Rom",
      "title": "Die alten Korbmaße heranziehen",
      "art": 9,
      "text": "Als du die Antwort für Rom vorbereitest, liegt noch deine erste Notiz zum Schiffsraum in der Tasche. Der Empfänger braucht die Menge und die Zahl der Wege. Mit nur einer dieser Zahlen hat er schon einmal falsch geplant.",
      "note": "Transport auf dem Tiber verband Rom mit seinem Seehafen. Nachrichten und Ware konnten unterschiedliche Wege und Geschwindigkeiten haben.",
      "choices": [
        {
          "label": "Beide Zahlen getrennt melden",
          "result": "Der Empfänger bestellt genug Träger für die Menge, die tatsächlich kommt.",
          "target": "weg-11"
        },
        {
          "label": "Den Unterschied an einem Beispiel erklären",
          "result": "Der Bäcker versteht, warum ein Korb weniger keine kleinere Bestellung bedeuten muss.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 14,
      "place": "Portus und Ostia",
      "title": "Ein Brief aus Rom",
      "art": 9,
      "text": "Nachdem die Eigentümer ihre Anteile erkannt haben, meldet sich eine Empfängerin flussaufwärts. Ihr Bäcker brauchte die Ladung gestern. Von eurem Streit weiß er nichts. Du sollst antworten, bevor die nächste Barke ablegt.",
      "note": "Transport auf dem Tiber verband Rom mit seinem Seehafen. Nachrichten und Ware konnten unterschiedliche Wege und Geschwindigkeiten haben.",
      "choices": [
        {
          "label": "Die Lieferzeit erklären",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Einen Ersatz vorschlagen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die alten Korbmaße heranziehen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 15,
      "place": "Der erste eigene Auftrag",
      "title": "Am Kai bleiben",
      "art": 5,
      "text": "Die ersten Träger rufen durcheinander. Du hast Zeit für eine einzige neue Regel.",
      "note": "Wachstafeln konnten geglättet und wieder beschrieben werden. Dauerhafte Nachweise brauchten Aufbewahrung oder Abschriften.",
      "choices": [
        {
          "label": "Für jeden Empfänger getrennt zählen",
          "result": "Die Käufer sehen ihre eigenen Reihen schon vor dem Abtransport.",
          "target": "schluss-0"
        },
        {
          "label": "Jede Übergabe bezeugen lassen",
          "result": "Der Name eines Menschen steht künftig neben jeder abgegebenen Menge.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 15,
      "place": "Der erste eigene Auftrag",
      "title": "Zu Sabinas Ofen zurückkehren",
      "art": 5,
      "text": "Prima hängt die leere Tafel neben die Tür. Morgen beginnt wieder ein gewöhnlicher Backtag.",
      "note": "Wachstafeln konnten geglättet und wieder beschrieben werden. Dauerhafte Nachweise brauchten Aufbewahrung oder Abschriften.",
      "choices": [
        {
          "label": "Zuerst die sicheren Bestellungen eintragen",
          "result": "Prima kann den ersten Teig ansetzen, bevor ein Großkunde kommt.",
          "target": "schluss-1"
        },
        {
          "label": "Eine Zeile für offene Schulden lassen",
          "result": "Die kleine Nachbarschaft behält ihren Kredit und weiß nun genau, was noch aussteht.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 15,
      "place": "Portus und Ostia",
      "title": "Der erste eigene Auftrag",
      "art": 5,
      "text": "Beim nächsten Schiff legt Naso dir eine leere Tafel hin. Sabina hat ihren Ofen wieder warm. Diesmal kannst du vor der Ankunft festlegen, wie eure Lieferung dokumentiert wird.",
      "note": "Wachstafeln konnten geglättet und wieder beschrieben werden. Dauerhafte Nachweise brauchten Aufbewahrung oder Abschriften.",
      "choices": [
        {
          "label": "Am Kai bleiben",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Zu Sabinas Ofen zurückkehren",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Deine Abschrift bleibt bei dir, wenn das Original ins Kontor geht.",
        "weg-2-0:1": "Ein Träger merkt sich dein Gesicht und verspricht, dich beim nächsten Umladen zu rufen.",
        "weg-2-1:0": "Unter drei Namen steht ein Brot täglich. Jetzt kennt ihr eure kleinste sichere Menge.",
        "weg-2-1:1": "Unter der Treppe findet sich ein Rest Gerste. Prima kann ihn beim nächsten Ansatz mitverwenden."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Die Hand am Maß",
      "text": "Felix erkennt deine Schrift, noch bevor die Körbe auf dem Kai stehen. Du kannst einen Streit nicht immer verhindern. Jetzt lässt sich aber feststellen, bei welcher Übergabe er begann."
    },
    "ende-1": {
      "title": "Zwei Bücher für einen Hafen",
      "text": "Zwischen Hafen und Backstube wandern nun zwei Abschriften. Sabina weiß früher, was ihr gehört, und Naso sieht, welche Last nie im Lager war."
    },
    "ende-2": {
      "title": "Am Tor der Backstube",
      "text": "Prima schneidet den ersten warmen Laib an. Mit deinem Wissen aus der Mühle kannst du am Kai für die kleinen Käufer eintreten, die sonst in einer einzigen Summe verschwinden."
    },
    "ende-3": {
      "title": "Kredit unter Nachbarn",
      "text": "In Sabinas Laden bleibt eine Zeile für Menschen, die erst später zahlen können. Du kennst jetzt den Preis dieses Vertrauens und kannst jeder Familie ihre eigene Rechnung zeigen."
    }
  },
  "afterword": {
    "schiff:0": "Auf Felix’ Tafel bleibt sein Siegel neben der Zwölf. Damas Name steht in keinem Protokoll.",
    "schiff:1": "Am folgenden Morgen findest du den Träger wieder am Kai. Diesmal nennt er schon beim Abladen den Empfänger.",
    "speicher:0": "Die beschriftete Scherbe dient Sabina als Muster. Nun legt sie für jede getrennte Bestellung eine eigene Notiz an.",
    "speicher:1": "Nasos besiegelte Neun bleibt im Speicherbuch stehen. Daneben vermerkt er die drei Maße, die direkt zur Mühle gingen."
  },
  "color": "#783d32",
  "foil": "#f3c98b",
  "chapters": 15,
  "endingRouteScene": "weg-2-1",
  "endArt": 5
};
