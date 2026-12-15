# Portfolio vNext · Design- und Qualitätsabnahme

Am 15. Dezember 2026 wurde die lokale Vorschau auf `codex/portfolio-design` mit dem Ausgangsstand `cb37b84` verglichen. Die Designrichtung bleibt bestehen. Die Ergebnisse beziehen sich auf die lokal gebaute Website. Eine Veröffentlichung ist separat zu entscheiden.

## Lesefluss und Gestaltung

Auf der Startseite beantwortet der Einstieg, womit sich Tobias beschäftigt. Die drei ausgewählten Projekte geben jeweils einen konkreten Einstieg in das Thema. Die gleichen Abbildungen in der Übersicht helfen beim Wiederfinden. Dort liegt auch der direkte Weg ins Spiel. Vier Projekte lassen sich noch gut auf einen Blick erfassen.

Die Artikel verwenden denselben Aufbau. Bei der Studie steht der Vergleich der Prognosefehler im Vordergrund. Beim Sprachassistenten und beim Spline-Experiment lassen sich die Beispiele direkt umschalten. Tetris behält die spielbare Demo. Das Inhaltsverzeichnis führt jeweils in den Text. Der persönliche Abschnitt auf der Startseite bleibt in der abgestimmten Fassung mit Schreibtisch und Homelab.

Die beiden weiter erreichbaren Blogseiten zeigten ohne öffentliche Beiträge zwei leere Listen. Jetzt erscheint ein kurzer Hinweis mit einem Link zu allen Projekten. Überschrift und Seitenabstände folgen der Projektübersicht. Die Hauptnavigation bleibt unverändert.

## Was bei der Bedienung auffiel

- Der erste Tab bietet „Zum Inhalt“ beziehungsweise „Skip to content“ an. Enter setzt den Fokus auf den Hauptbereich. Der nächste Tab erreicht dessen ersten Link. Die Markierung hebt sich in beiden Farbschemata ab und bleibt auch an Galeriebildern vollständig sichtbar.
- Die Inhaltsverzeichnisse behalten ihre benannte Navigation. Das zusätzliche `aside` innerhalb des Artikels entfällt. Damit verschwindet der wiederkehrende axe-Hinweis zur Verschachtelung in allen 24 geprüften Artikelansichten.
- Die Galerie respektiert die Systemeinstellung für reduzierte Bewegung beim Öffnen und beim Überfahren der Bilder. Vollansicht und Diagrammlinks öffnen weiterhin die Originale.
- Das Spielmenü konnte beim Laden den Fokus aus dem Artikel übernehmen und Tab im Menü festhalten. Die Einbettung stellt beim automatischen Fokuswechsel die Leseposition wieder her. Beim Durchtabben führt „Im neuen Tab spielen“ zum selben Spiel. Maus und Touch bedienen die Demo weiterhin direkt im Artikel. Das Spiel selbst blieb unverändert.

## Prüfstand und Ergebnisse

Die Prüfung lief unter Node 24 mit Astro 7.5.1. `npm run check` umfasst Inhaltsprüfung, Tests, ESLint, Astro-Check, Build, Suchindex und Prüfungen am erzeugten HTML. Alle acht Tests bestanden. Astro meldete keine Fehler, Warnungen oder Hinweise. Der Build enthielt 14 Seiten in zwei Sprachen. Die Prüfung erfasste 404 interne Verweise und Ressourcen. Die fünf externen Ziele waren zum Prüfzeitpunkt erreichbar.

Die zusätzlichen Browserläufe mit Playwright liefen separat gegen die lokale Vorschau auf `http://localhost:4321/`. Sie sind kein Bestandteil von `npm run check`.

| Prüfung | Beobachtung |
| --- | --- |
| 42 Ansichten in Chromium 160 | Start, Projektliste, vier Artikel und Blog in sechs Konfigurationen. Titel, Sprache und Farbschema stimmten. Keine horizontale Überbreite, defekten Ressourcen oder Fehlerdialoge. |
| axe-core 4.10.3 | In der abschließenden Stichprobe blieben keine automatischen Befunde für die geprüften WCAG-A/AA-Regeln und Best Practices. Externe Frames waren ausgenommen. |
| 35 Tastaturprüfungen | Sieben Seiten in fünf Konfigurationen, darunter 320 px ohne JavaScript. Sprunglink und Fokusfolge funktionierten. Galerie, Pfeiltasten, Escape und die Originalbilder wurden gesondert geprüft. |
| 24 Ladevorgänge mit der Demo | 16 in Chromium, acht in Firefox 157. Ohne vorherige Eingabe führte Tab zum Sprunglink. Beim Start mit Fokus auf Sprunglink, Spielverweis oder Hauptbereich blieb das Ziel erhalten. |
| Spiel und Artikel | In beiden Browsern öffnete Enter das Spiel in einem eigenen Tab. Start, Pause und Fortsetzen funktionierten eingebettet. Chromium prüfte zusätzlich die Größen 1440 × 940, 390 × 844, 320 × 660 und 844 × 390. |

Die sechs Konfigurationen waren 1440 × 960 auf Deutsch hell und Englisch dunkel, 390 × 844 auf Deutsch und Englisch dunkel, 320 × 660 auf Deutsch hell sowie 768 × 1024 auf Englisch hell. Firefox meldete bei der externen Demo unbekannte Freigaben für `autoplay` und `clipboard-write` sowie Vorrang von `frame-ancestors`. In einem Durchlauf erschienen zusätzlich CSP-Meldungen im Modus „Report-Only“. Die Spielabläufe funktionierten bei der Nachprüfung.

## Bildgrößen und Ladeverhalten

Für Titelbild, Galerie und Versuchsdiagramme erzeugt Astro passende WebP-Größen. Die PNG-Dateien bleiben unter den bisherigen Adressen verfügbar. Das spart besonders in der Projektübersicht und im längeren Spline-Artikel Daten.

| Seite | 390 px vorher → jetzt in KiB | 1440 px vorher → jetzt in KiB | LCP jetzt bei 390 / 1440 px in ms |
| --- | ---: | ---: | ---: |
| Startseite | 328 → 328 | 340 → 340 | 360 / 368 |
| Projekte | 267 → 92 | 243 → 47 | 108 / 116 |
| Bachelorarbeit | 22 → 22 | 22 → 22 | 116 / 140 |
| Local Voice Agent | 23 → 23 | 23 → 23 | 116 / 124 |
| Spline-Experiment | 24 → 25 | 191 → 53 | 120 / 128 |
| Tetris-Artikel | 26 → 27 | 26 → 27 | 112 / 124 |

Gemessen wurde jeweils vor dem ersten Scrollen mit leerem Cache, deutscher Oberfläche und hellem Farbschema. Die Simulation verwendete 10 Mbit/s im Download, 5 Mbit/s im Upload und 40 ms Latenz. Die Pixeldichte betrug 2 bei 390 × 844 und 1 bei 1440 × 960. Der Ausgangswert stammt aus einem Lauf, der Endwert ist der Median aus drei Läufen.

Die Datenmenge umfasst die Antwortkörper der Seite und der bereits geladenen eigenen Ressourcen einschließlich vorab geladener Bilder (`encodedBodySize`). HTTP-Header und das externe Spiel sind ausgenommen. Welche Bilder der Browser vorab lädt, hängt auch vom Abstand zum sichtbaren Bereich ab. LCP bezeichnet den Zeitpunkt, zu dem der größte sichtbare Inhalt gezeichnet wurde. In den 36 abschließenden Messungen wurden keine unerwarteten Layoutverschiebungen im Hauptdokument erfasst. Die Werte beschreiben die lokale Simulation. Sie erlauben keine Aussage zur tatsächlichen Ladezeit über Cloudflare oder zur Spielbereitschaft der Demo.

## Kurzer Nachtest vor einer Freigabe

1. `npm run check` ausführen. Die Vorschau mit `npm run preview -- status` prüfen und bei Bedarf mit `npm run preview` starten.
2. In beiden Sprachen ein Projekt über die Startseite öffnen und zur Liste zurückkehren. Über „Über mich“ die Sprache wechseln und dem Link zum Klang der Combo folgen. Im mobilen Menü Escape und das Schließen durch Tippen außerhalb ausprobieren.
3. Den Tetris-Artikel direkt öffnen. Während die Demo lädt, Tab drücken. Den Fokus danach beim Spielverweis belassen und prüfen, ob er nach dem Laden erhalten bleibt. Vom letzten Quellenlink aus muss Tab das Inhaltsverzeichnis erreichen. Separates Spielen mit Enter und eingebettetes Spielen per Touch ausprobieren.
4. Eine Galerieaufnahme öffnen, mit Pfeiltasten wechseln, mit Escape schließen und den zurückgegebenen Fokus prüfen. Datensätze im Spline-Artikel wechseln, Zahlen mit der Tabelle vergleichen und eine Grafik in Originalgröße öffnen.
5. Die mobile Bedienung des Portfolios auf einem echten Gerät und die Lesereihenfolge mit einem Screenreader prüfen. Vor einer Veröffentlichung die Buildumgebung von Cloudflare prüfen. Diese drei Punkte waren nicht Teil der lokalen Abnahme.

Die Browsergrößen und Touch-Eingaben wurden emuliert. Die automatische Prüfung ist kein vollständiger Nachweis der Barrierefreiheit.
