# Release von tobrojekt.dev

## Aktueller Kandidat

Für die Website ist `1.0.0-rc.1` der erste lokale Kandidat für `v1.0.0`. Das Paket bleibt privat. Die Versionsnummer des Spiels Tetris ist davon unabhängig. Die bisherige Website führte `0.1.0` in `package.json`, ohne einen zugehörigen Git-Tag.

Der Kandidat basiert auf dem Designstand `b1c0c4c`. Er enthält die Wartung ab `a499285` und die [überarbeitete Gestaltung](../design/Portfolio-vNext-plan.md). Der zuletzt über GitHub bestätigte produktive Vergleichsstand war am 15. Dezember 2026 `3aaf034` mit dem bereits veröffentlichten Tetris-Artikel. Die [Abnahme der Gestaltung](../design/Portfolio-vNext-Abnahme.md) beschreibt den Stand vor den Änderungen für die Auslieferung.

## Lokale Prüfung

Im Stammverzeichnis mit der Node-Version aus `.node-version` ausführen. `npm ci` ersetzt die installierten Abhängigkeiten im gewählten Verzeichnis.

```sh
npm ci
npm run check
npm audit
npm run preview -- --host localhost --port 4321
```

`npm run check` baut die statische Website einschließlich der Nachbearbeitung und des Pagefind-Index. Die Prüfung umfasst die kanonischen Adressen, Sprachfassungen, internen Links, die Sitemap, beide Fehlerseiten und die Weiterleitungsdatei. Die aktuelle Struktur besteht aus sechs öffentlich gelisteten Seiten pro Sprache. Die zwei leeren Blogansichten und zwei Fehlerseiten sind von der Suche ausgenommen.

Für die eingebettete Partie die [deutsche Vorschau](http://localhost:4321/de/projects/tetris/) auf `localhost` nutzen. Start, Pause, Fortsetzen und den Fokus beim Laden prüfen. Außerdem im hellen und dunklen Modus auf einem echten Smartphone das Menü, „Über mich“, den Sprachwechsel und die Projektgrafiken ausprobieren. Mit einem Screenreader den Sprung zum Inhalt, die Überschriften, das Inhaltsverzeichnis und die Rückkehr aus der Galerie prüfen.

### Auslieferung wie bei Pages

Astros Vorschau und Cloudflare behandeln fehlende Seiten und Weiterleitungen unterschiedlich. Für die [lokale Pages-Simulation](https://developers.cloudflare.com/pages/functions/local-development/) nach dem Build in einem zweiten Terminal ausführen. Der Befehl startet einen lokalen Server.

```sh
npx wrangler@4.173.1 pages dev dist --ip 127.0.0.1 --port 8788
```

| Aufruf unter `http://127.0.0.1:8788` | Erwartung |
| --- | --- |
| `/` und `/de/` | 200 mit passender Sprache und kanonischer Adresse |
| `/de/search`, `/de/tags/python`, `/de/projects/tobrojekt-dev/` | 301 direkt auf `/de/projects/` |
| `/blogs` und `/de/blogs/test` | 302 auf `/` beziehungsweise `/de/`, solange der Blog pausiert |
| `/projects/unknown/` und `/de/projects/unknown/` | 404 in der jeweiligen Sprache, mit Links zu Projekten und Startseite |
| `/sitemap.xml` und `/robots.txt` | 200, beide Sprachen im Verzeichnis und Verweis auf die öffentliche Sitemap |

Die Regeln stehen in [public/_redirects](../../public/_redirects). Die [Fehlerseiten von Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) benötigen `404.html` und `de/404.html`. Deshalb verschiebt `scripts/prepare-pages.mjs` die verschachtelte deutsche Ausgabe vor der Indexierung. Beim Reaktivieren des Blogs die temporären Regeln in beiden Sprachen entfernen und die Indexierung erneut testen.

## Cloudflare Pages

Am 15. Dezember 2026 wurden die Einstellungen des Projekts `tobrojekt-dev` und das Buildprotokoll des produktiven Commits `3aaf034` im Dashboard geprüft.

| Einstellung | Bestätigter Stand |
| --- | --- |
| Repository | `TobiasAlexanderWulff/tobrojekt.dev`, öffentlich |
| Produktionsbranch | `main` mit automatischer Veröffentlichung |
| Vorschauen | Automatische Branch-Deployments sind ausgeschaltet. Die Vorschau-URLs sind öffentlich zugänglich. |
| Build | Build-System v3, Projektwurzel im Stammverzeichnis, `npm run build`, Ausgabe `dist` |
| Bisherige Laufzeit | Node 22.23.4 und npm 10.9.9, automatische Installation mit `npm install --progress=false` |
| Kandidat | `.node-version` gibt Node 24.22.3 vor. In den sichtbaren Einstellungen für Produktion und Vorschau war keine abweichende `NODE_VERSION` gesetzt. |

Der Installationsbefehl aus dem Protokoll und `npm run build` wurden lokal mit beiden Node-Versionen durchgespielt. Das offizielle Node-24-Archiv enthält npm 11.19.1 und ließ die Lockdatei unverändert. npm 10.9.9 entfernte in der temporären Kopie 42 Angaben zu `libc` bei optionalen Paketen. Die aufgelösten Paketversionen blieben gleich. Für die Entwicklung weiterhin `npm ci` verwenden.

Die [Buildumgebung](https://developers.cloudflare.com/pages/configuration/build-image/) unterstützt die Versionsdatei. Beim ersten Cloudflare-Build dieses Kandidaten die tatsächlich gewählte Node-Version, die Installation und den Lauf von `postbuild` im Protokoll prüfen. Die bestehenden [Build-Einstellungen](https://developers.cloudflare.com/pages/configuration/build-configuration/) wurden beibehalten.

## Freigabe und Rückkehr

1. Vor einem Push über die öffentliche Bereitstellung des Kandidaten entscheiden. Ein Push auf `dev` veröffentlicht den Quellstand auf GitHub und erzeugt bei der aktuellen Einstellung keine automatische Pages-Vorschau. Für eine externe Vorschau gezielt einen freigegebenen Branch auswählen. Die bestehende Freigabe des eingebetteten Spiels für die jeweilige Domain separat prüfen.
2. Nach der Entscheidung für den stabilen Release `package.json` und die Lockdatei mit `npm version 1.0.0 --no-git-tag-version --ignore-scripts` aktualisieren. Im [Changelog](../../CHANGELOG.md) das tatsächliche Veröffentlichungsdatum eintragen. Tests und Vorschau auf dem endgültigen Stand wiederholen.
3. Vor dem Wechsel auf `main` den zuletzt funktionierenden Produktionsstand in Cloudflare festhalten. Nach Freigabe den geprüften Stand veröffentlichen, die öffentliche Domain anhand der Tabelle kontrollieren und den produktiven Commit mit `v1.0.0` kennzeichnen.
4. Bei einer Regression nach Freigabe zum [letzten funktionierenden Produktionsdeployment zurückkehren](https://developers.cloudflare.com/pages/configuration/rollbacks/). Anschließend die öffentliche Domain erneut prüfen und die Ursache im Repository korrigieren. Den veröffentlichten Tag auf dem ursprünglichen Commit belassen.
