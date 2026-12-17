# Lokale Schriften

Alatsi, Instrument Sans und Red Hat Mono — die Schriften des Stitch-Entwurfs,
nach dem auch systems.duebon-engineering.de gestaltet ist. Sie liegen hier,
damit beim Seitenaufruf **keine** Verbindung zu `fonts.googleapis.com` oder
`fonts.gstatic.com` entsteht — ein solcher Link überträgt die IP jedes
Besuchers an Google, bevor ein Cookie-Banner überhaupt erscheinen kann.

Eingebunden per `@font-face` am Kopf von `client/src/index.css`. Dort stehen
auch die `unicode-range`-Angaben; sie stammen unverändert von Google, damit der
Browser `latin-ext` nur nachlädt, wenn der Text es braucht.

| Datei | Familie | Subset |
|---|---|---|
| `alatsi-latin.woff2` | Alatsi 400 (Überschriften) | latin |
| `alatsi-latin-ext.woff2` | Alatsi 400 | latin-ext |
| `instrument-sans-latin.woff2` | Instrument Sans, Gewicht 400–700 (Text) | latin |
| `instrument-sans-latin-ext.woff2` | Instrument Sans, Gewicht 400–700 | latin-ext |
| `red-hat-mono-latin.woff2` | Red Hat Mono, Gewicht 300–700 (Daten, Code) | latin |
| `red-hat-mono-latin-ext.woff2` | Red Hat Mono, Gewicht 300–700 | latin-ext |

Alle stehen unter der SIL Open Font License 1.1, lokales Hosten ist erlaubt.
Bezogen aus den npm-Paketen `@fontsource/alatsi`,
`@fontsource-variable/instrument-sans` und `@fontsource-variable/red-hat-mono`
(Version 5.3.1), Dateien `*-wght-normal.woff2` bzw. `*-400-normal.woff2`.

Zum Aktualisieren: `npm pack` der drei Pakete, die Dateien aus `files/`
umbenannt hierher kopieren. Die `@font-face`-Blöcke müssen nur angefasst
werden, wenn sich die `unicode-range` ändert.
