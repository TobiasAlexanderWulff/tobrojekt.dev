# Release von tobrojekt.dev

## Version 1.0.0

`v1.0.0` ist die erste stabile Version von [tobrojekt.dev](https://tobrojekt.dev/de/). Das npm-Paket bleibt privat. Die Versionsnummer des Spiels Tetris ist davon unabhängig.

Die freigegebene [Cloudflare-Vorschau](https://902d186f.tobrojekt-dev.pages.dev/de/) stammt vom Commit `34e1f8a` (`1.0.0-rc.1`). Für die stabile Fassung wurden nur die Versionsangaben und die Dokumentation aktualisiert. Der vorherige Produktionsstand war `3aaf034`. Die [Gestaltungsentscheidungen](../design/Portfolio-vNext-plan.md) und die [Abnahme](../design/Portfolio-vNext-Abnahme.md) dokumentieren die Entwicklung der Oberfläche.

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
| Produktion vor v1.0.0 | Node 22.23.4 und npm 10.9.9, automatische Installation mit `npm install --progress=false` |
| Vorschau `34e1f8a` | Node 24.22.3 gemäß `.node-version`, `npm clean-install --progress=false` und `npm run build`. Der Schritt `postbuild` bereitete beide Fehlerseiten vor und indexierte zwölf Seiten. |

Der Installationsbefehl aus dem Protokoll und `npm run build` wurden lokal mit beiden Node-Versionen durchgespielt. Das offizielle Node-24-Archiv enthält npm 11.19.1 und ließ die Lockdatei unverändert. npm 10.9.9 entfernte in der temporären Kopie 42 Angaben zu `libc` bei optionalen Paketen. Die aufgelösten Paketversionen blieben gleich. Für die Entwicklung weiterhin `npm ci` verwenden.

Die [Buildumgebung](https://developers.cloudflare.com/pages/configuration/build-image/) unterstützt die Versionsdatei. Nach Änderungen die tatsächlich gewählte Node-Version, die Installation und den Lauf von `postbuild` im Protokoll prüfen. Die bestehende [Buildkonfiguration](https://developers.cloudflare.com/pages/configuration/build-configuration/) wurde beibehalten.

Das Spiel erlaubt die Einbettung auf `https://tobrojekt.dev` und `http://localhost:4321`. Auf der Vorschau-Domain `pages.dev` funktioniert der separate Spiellink. Die eingebettete Partie nach der Veröffentlichung auf der Hauptdomain prüfen.

## Freigabe und Rückkehr

1. Vor dem Push prüfen, welche Inhalte öffentlich werden. Für eine gezielte Vorschau in Cloudflare nur den gewählten Branch einschließen. Nach dem Build die vorherigen Branch-Einstellungen wiederherstellen.
2. Versionsnummer und Lockdatei mit `npm version <version> --no-git-tag-version --ignore-scripts` aktualisieren. Den Platzhalter durch die Zielversion ersetzen, das Veröffentlichungsdatum im [Changelog](../../CHANGELOG.md) eintragen und die Prüfungen wiederholen.
3. Vor dem Wechsel auf `main` das letzte funktionierende Produktionsdeployment festhalten. Nach Freigabe den geprüften Stand veröffentlichen, die öffentliche Domain anhand der Tabelle kontrollieren und den produktiven Commit mit dem passenden Git-Tag und GitHub-Release kennzeichnen.
4. Bei einer Regression nach Freigabe zum [letzten funktionierenden Produktionsdeployment zurückkehren](https://developers.cloudflare.com/pages/configuration/rollbacks/). Anschließend die öffentliche Domain erneut prüfen und die Ursache im Repository korrigieren. Den veröffentlichten Tag auf dem ursprünglichen Commit belassen.
