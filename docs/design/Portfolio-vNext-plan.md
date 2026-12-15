# Portfolio vNext • Lokale Vorschau

Die Ergebnisse der [Design- und Qualitätsabnahme vom 15. Dezember 2026](Portfolio-vNext-Abnahme.md) ergänzen die folgenden Entwurfsentscheidungen. Die Veröffentlichung bleibt eine eigene Entscheidung.

## Leitidee

Was baut Tobias, wie denkt er und was davon kann ich öffnen? Der erste Bildschirm beantwortet diese Fragen mit einer persönlichen Begrüßung und drei konkreten Projekten. Das kantige T, Orange, Dunkelblau, das zweisprachige Menü und der Hell-Dunkel-Wechsel bleiben. Die Reihenfolge stammt weiterhin aus den öffentlichen Projektdaten. Tetris bleibt über die Projektliste erreichbar.

## Spezifikation der bestätigten Ansicht

- Desktopreferenz 1469 × 1071. Weißer Hintergrund (#fff), Kopfzeile etwa 84 px, feine graublaue Linie, rund 5 % Seitenabstand. Links das bestehende T mit `tobrojekt.dev`, Projekte, Über mich. Rechts das bisherige Sonnensymbol, English und Deutsch.
- Oben zwei Spalten. Links „Hey, ich bin Tobias.“ in kräftiger Systemschrift mit engem Lauf, rund 60 px. Nur der Punkt ist orange. Darunter „Ich entwickle Software mit Python. Mich interessiert, wie aus Daten Prognosen werden und wie KI auf dem eigenen Rechner läuft.“ in rund 21/32 px. „Projekte entdecken“ mit Pfeil nach unten und „GitHub“ mit Außenpfeil. Dunkelblauer Button, 8 px Radius, unterstrichener Textlink.
- Rechts die separat erzeugte transparente Punktlandschaft in Orange und Blau, etwa 2:1, ohne Rahmen, Verlauf oder überlagerte Texte. Keine automatische Bewegung. Dunkle Ansicht mit aufgehellten Punkten. Keine externen Dienste oder Webfonts.
- „Ausgewählte Projekte“ (32 px) und „Alle Projekte“ mit Rechtspfeil. Drei offene Spalten mit etwa 38 px Abstand und hellgraublauen Diagrammen im Verhältnis 2:1. Projekttitel (23 px) und Rechtspfeil, dann die vorhandenen Kurztexte in 16/25 px. Keine Tag-Leisten oder Statusplaketten auf der Startseite. Dunkelblau #0f172a, Text #334155, Akzent #ff7300. Feine Linienpfeile, 1 em. Fokus sichtbar, kein Schatten.
- „Kovarianzprognosen mit PCA“, „Local Voice Agent“, „Sigmoid-Spline-Experiment“. Die Diagramme veranschaulichen die Themen schematisch und zeigen keine gemessenen Forschungsergebnisse. Ein Link je Projekt, alle Illustrationen vor Screenreadern verborgen. Die Projektliste behält Metadaten und vollständige Titel.
- Bei schmalen Breiten folgen erst Text und Links, dann Grafik, dann Projekte untereinander. Auf Deutsch und Englisch ohne seitlichen Überlauf. Die gemeinsame Kopf- und Fußzeile folgt der unten beschriebenen Vorschau.

## Navigation und Fußzeile in der lokalen Vorschau

Das T mit dem Schriftzug führt zur Startseite. In der Projektliste und in jedem Artikel trägt „Projekte“ einen orangefarbenen Strich. Auf der Startseite folgt die Markierung den Sprüngen zu den ausgewählten Projekten und zu „Über mich“. Sonne und Mond zeigen das aktuelle Farbschema. Die aktive Sprache hebt sich im gemeinsamen Umschalter ab.

Unter 46 rem stehen Farbschema und Menü neben dem Logo. Das Menü öffnet sich im Seitenfluss. Die Sprachwahl folgt den beiden Links. Escape führt den Fokus zur Menütaste zurück. Ohne JavaScript sind Links und Sprachwahl direkt sichtbar. Die Animation entfällt bei reduzierter Bewegung.

Am Seitenende greift eine kleine Punktlandschaft das Motiv der Startseite auf. Unter 52 rem stehen GitHub und „Nach oben“ unter der Illustration. „Nach oben“ führt zum Seitenanfang, der nächste Tab zum Logo.

## Über mich in der lokalen Vorschau

Der Abschnitt unter `#about` erzählt auf Deutsch und Englisch vom Studium, vom Klang einer Combo bei Tetris und vom eigenen Homelab. Der Link im Fließtext führt in der gewählten Sprache direkt zur Combo im Tetris-Artikel. Er erscheint zusammen mit dem Beispiel nur bei einem öffentlichen Eintrag. Der Sprachwechsel behält die beiden gemeinsamen Sprungziele der Startseite bei.

Die Illustration zeigt einen stilisierten Arbeitsplatz. Der Monitor neben dem Server zeigt die Punktlandschaft der Startseite. Für das helle und das dunkle Farbschema gibt es je eine eigene Fassung. Auf schmalen Geräten steht das Bild zwischen Studium und Praxisbeispiel. Die drei Werkzeuggruppen folgen unter einer feinen Trennlinie. Die Icons dienen der Orientierung, die Bezeichnungen stehen im Text.

## Projektübersicht in der lokalen Vorschau

Die Liste verbindet die drei Illustrationen der Startseite mit dem vorhandenen Tetris-Titelbild. Bei vier Projekten genügen direkte Wege zum Text und zur Demo. Die Reihenfolge folgt weiterhin der Priorität öffentlicher Einträge. Nur ein tatsächlich hinterlegter Demo-Link führt aus dem Portfolio heraus.

- Die Referenz mit 1436 × 1095 px übernimmt die Kopfzeile der Startseite mit „Projekte“, „Über mich“, Farbschema und Sprachwahl. „Projekte“ ist unterstrichen. Als Einstieg genügt „Projekte.“ mit dem orangefarbenen Schlusspunkt. Die Fußzeile verwendet weiterhin den aktuellen Namen und das aktuelle Jahr.
- Auf Weiß stehen der dunkelblaue Titel mit etwa 60 px und vier offene Zeilen in einem Rahmen von 90 % Breite. Feine Trennlinien, rund 22 px Abstand zur Linie, links etwa 24 % für die unveränderten Diagramme oder das vollständige Titelbild ohne Überlagerung. Daneben jeweils ein Projekttitel mit Rechtspfeil (28 px), ein kurzer Text (18 px) und bis zu vier Begriffe mit Mittelpunkten (16 px). Der Status rechts steht in Textform mit Häkchen oder orangefarbenem Punkt. „Jetzt spielen“ mit Außenpfeil öffnet das Spiel direkt.
- Die Reihenfolge lautet Bachelorarbeit, Local Voice Agent, Sigmoid-Spline-Experiment, Tetris. Der Link im Titel öffnet den Artikel in der aktuellen Sprache. Die Bildfläche gehört zum gleichen Link. Bei weniger Platz rücken Status und Demo unter den Text, auf dem Smartphone folgt der Text dem Bild. Die dunkle Variante nutzt die Farben der bestehenden Startseite.

## Vier Detailseiten in der lokalen Vorschau

Bei Tetris stehen „Alle Projekte“, „Tetris.“, die bestehende Einleitung und „Im neuen Tab spielen“ links neben der laufenden Demo. GitHub und der Release bleiben davon unabhängig erreichbar. Das Spiel behält seine eigenen Bedienelemente, die Galerie ihre drei Bilder. Auf schmalen Geräten bleibt die eingebettete Partie im Hochformat 74 Prozent der kleinen Viewporthöhe hoch.

Bei der Bachelorarbeit führt „Zur Auswertung“ zur Einordnung im Text. Die Grafik stellt die direkte Kovarianzpersistenz auf 100 und das Verfahren mit PCA und ARFIMA auf 77,30. Grundlage sind 8.784 Prognosen. Die Senkung des gesamten RMSE um 22,70 % und der kleinere Einzelfehler an 35,3 % der Zeitpunkte beantworten unterschiedliche Fragen. Deshalb bleiben beide Aussagen beieinander. Die Angaben sind auf diesen Testzeitraum begrenzt.

Beim Local Voice Agent vergleicht „Wer spricht wann?“ zwei Verläufe derselben Unterbrechung. Die orange Spur bleibt gleich. Die blaue Spur des Assistenten bricht mit Barge-in ab und läuft ohne Barge-in weiter. Das Schema enthält keine Aufnahmen, benötigt kein Mikrofon und verbindet sich mit keinem Sprachmodell. „So funktioniert Barge-in“ führt zur Erklärung im Artikel.

Beim Sigmoid-Spline-Experiment zeigt „Genauigkeit im Vergleich“ die Werte für FashionMNIST, CIFAR-10 oder Tiny ImageNet. Die Skala reicht bei allen drei Datensätzen von 0 bis 100 Prozent. Der Abstand zu ReLU wird in Prozentpunkten angegeben. Alle neun Ergebnisse stehen außerdem zusammen in der Tabelle. Die fünf vorhandenen Abbildungen lassen sich im Original öffnen.

Die Seiten nutzen den weißen Hintergrund, den orangefarbenen Schlusspunkt, dieselbe Schrift und dieselbe Navigation wie die Übersicht. Unter der Trennlinie stehen links das mitlaufende Inhaltsverzeichnis und die Projektdaten, rechts der Artikel. Auf mobilen Geräten ist das Verzeichnis aufklappbar. Links und Diagrammwerte funktionieren auch ohne zusätzliche Visualisierungsbibliothek.

## Prüfschritte für die Vorschau

1. **Startseite ausprobieren.** Ohne Erklärung ein Projekt, die komplette Liste und GitHub finden. Mit 320, 390, 844 und 1440 px, Tastatur, beiden Sprachen und Farbschemata prüfen. Bildgröße und Lesbarkeit beurteilen.
2. **Projektliste ausprobieren.** Ohne Umweg zur laufenden Partie gelangen, den Artikel getrennt öffnen und auf Deutsch und Englisch zwischen Studie und Experiment unterscheiden. Suche oder Filter erst bei Bedarf.
3. **Detailseiten ausprobieren.** Direkt im Artikel spielen und das Spiel separat öffnen. In der Studie den Unterschied zwischen Gesamtfehler und einzelnen Prognosen erklären und die Einordnung im Text finden. Beim Sprachassistenten beide Gesprächsverläufe vergleichen. Im Experiment die Datensätze mit den Pfeiltasten wechseln, die Werte mit der Tabelle abgleichen und eine Heatmap in Originalgröße öffnen.
4. **Über mich ausprobieren.** Auf der Startseite und aus einem Artikel zum Profil springen, die Sprache wechseln und über das Beispiel zum Klang der Combo gelangen. Am Smartphone die zurückgeklappte Navigation und den Lesefluss prüfen.
5. **Navigation ausprobieren.** Auf dem Handy das Menü öffnen, unterhalb auf die Überschrift tippen und prüfen, dass nur das Menü schließt. Danach per Tastatur die Sprache wechseln, einen Artikel öffnen und über „Nach oben“ zum Logo gelangen.
6. **Freigabe getrennt entscheiden.** Erst Wartung, dann Gestaltung beurteilen. Vor einer Veröffentlichung Buildumgebung prüfen, beide Sprachen durchklicken und mobile Darstellung abnehmen. Der erste [lokale Release-Kandidat](../development/release.md) trägt die Version `1.0.0-rc.1`.
