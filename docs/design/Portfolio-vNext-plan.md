# Portfolio vNext • Startseite zur lokalen Vorschau

## Leitidee

Was baut Tobias, wie denkt er und was davon kann ich öffnen? Der erste Bildschirm beantwortet diese Fragen mit einer persönlichen Begrüßung und drei konkreten Projekten. Das kantige T, Orange, Dunkelblau, das zweisprachige Menü und der Hell-Dunkel-Wechsel bleiben. Die Reihenfolge stammt weiterhin aus den öffentlichen Projektdaten. Tetris bleibt über die Projektliste erreichbar.

## Spezifikation der bestätigten Ansicht

- Desktopreferenz 1469 × 1071. Weißer Hintergrund (#fff), Kopfzeile etwa 84 px, feine graublaue Linie, rund 5 % Seitenabstand. Links das bestehende T mit `tobrojekt.dev`, Projekte, Über mich. Rechts das bisherige Sonnensymbol, English und Deutsch.
- Oben zwei Spalten. Links „Hey, ich bin Tobias.“ in kräftiger Systemschrift mit engem Lauf, rund 60 px. Nur der Punkt ist orange. Darunter „Ich entwickle Software mit Python. Mich interessiert, wie aus Daten Prognosen werden und wie KI auf dem eigenen Rechner läuft.“ in rund 21/32 px. „Projekte entdecken“ mit Pfeil nach unten und „GitHub“ mit Außenpfeil. Dunkelblauer Button, 8 px Radius, unterstrichener Textlink.
- Rechts die separat erzeugte transparente Punktlandschaft in Orange und Blau, etwa 2:1, ohne Rahmen, Verlauf oder überlagerte Texte. Keine automatische Bewegung. Dunkle Ansicht mit aufgehellten Punkten. Keine externen Dienste oder Webfonts.
- „Ausgewählte Projekte“ (32 px) und „Alle Projekte“ mit Rechtspfeil. Drei offene Spalten mit etwa 38 px Abstand und hellgraublauen Diagrammen im Verhältnis 2:1. Projekttitel (23 px) und Rechtspfeil, dann die vorhandenen Kurztexte in 16/25 px. Keine Tag-Leisten oder Statusplaketten auf der Startseite. Dunkelblau #0f172a, Text #334155, Akzent #ff7300. Feine Linienpfeile, 1 em. Fokus sichtbar, kein Schatten.
- „Kovarianzprognosen mit PCA“, „Local Voice Agent“, „Sigmoid-Spline-Experiment“. Die Diagramme veranschaulichen die Themen schematisch und zeigen keine gemessenen Forschungsergebnisse. Ein Link je Projekt, alle Illustrationen vor Screenreadern verborgen. Die Projektliste behält Metadaten und vollständige Titel.
- Bei schmalen Breiten folgen erst Text und Links, dann Grafik, dann Projekte untereinander. Auf Deutsch und Englisch ohne seitlichen Überlauf. Über mich und Fußzeile behalten ihre Inhalte.

## Kleine nächste Schritte

1. **Startseite ausprobieren.** Ohne Erklärung ein Projekt, die komplette Liste und GitHub finden. Mit 320, 390, 844 und 1440 px, Tastatur, beiden Sprachen und Farbschemata prüfen. Bildgröße und Lesbarkeit beurteilen.
2. **Projektliste erst nach Feedback.** Den Nutzen der heutigen Metadaten prüfen. Ein spielbares Projekt, eine Studie und ein Experiment sollen eindeutig zu unterscheiden sein. Suche oder Filter erst bei Bedarf.
3. **Detailseiten danach.** Tetris und die Bachelorarbeit als unterschiedliche Lesesituationen testen. Bei Tetris zählt der schnelle Spielstart, bei der Arbeit eine nachvollziehbare Fragestellung mit Ergebnissen und Quellen.
4. **Freigabe getrennt entscheiden.** Erst Wartung, dann Gestaltung beurteilen. Vor einer Veröffentlichung Buildumgebung prüfen, beide Sprachen durchklicken und mobile Darstellung abnehmen. Noch keine Versionsnummer festgelegt.
