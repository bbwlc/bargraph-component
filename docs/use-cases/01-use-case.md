# Use Case 01 — Animated BarGraph als npm-Package erstellen und einbinden

## Zusammenfassung

Ein Entwickler erstellt eine animierte BarGraph-Komponente in React, veröffentlicht sie als npm-Package (auf npmjs.com oder GitHub Packages) und bindet sie anschliessend in einem zweiten React-Projekt via `node_modules` ein. Zusätzlich wird ein BarGraph-Package eines Lernpartners im selben Projekt verwendet.

## Akteure

- **Entwickler (Autor)** — erstellt, baut und publiziert das React-Package
- **Entwickler (Konsument)** — installiert das Package und nutzt es in einem eigenen Projekt
- **Lernpartner** — stellt ein eigenes React-Package zur Verfügung
- **npmjs.com / GitHub Packages** — Paket-Registry als Verteilungsplattform

## Vorbedingungen

- Node.js und npm sind installiert
- Ein npmjs.com-Konto ist vorhanden (oder GitHub Packages ist konfiguriert)
- Das Projekt `bargraph-component` ist mit Vite + React aufgesetzt
- `package.json` enthält `"name"`, `"version"`, `"main"` / `"module"` und `"peerDependencies": { "react": ">=18" }`

## Hauptablauf

### Teil 1 — Package erstellen und publizieren

1. Entwickler implementiert die `BarGraph`-Komponente mit CSS-Animation (Bars wachsen beim Mount von 0 auf ihre Zielhöhe)
2. Entwickler konfiguriert den Vite-Build als Library (`build.lib` in `vite.config.js`) mit `entry: src/index.js`
3. `src/index.js` exportiert die Komponente: `export { default as BarGraph } from './BarGraph'`
4. Entwickler führt `npm run build` aus — erzeugt `dist/` mit ES- und CJS-Bundle
5. Entwickler führt `npm publish` aus — Package ist auf npmjs.com verfügbar

### Teil 2 — Package im zweiten Projekt einbinden

6. Entwickler erstellt ein neues React-Projekt (`npm create vite@latest my-app`)
7. Entwickler installiert das eigene Package: `npm install <package-name>`
8. Entwickler installiert das Package des Lernpartners: `npm install <partner-package-name>`
9. Entwickler importiert und verwendet beide Komponenten in der App

### Teil 3 — Darstellung im Browser

10. Beim Laden der Seite mountet die `BarGraph`-Komponente
11. Die Balken animieren von Höhe `0` auf ihre berechnete Zielhöhe
12. Labels und Werte sind unterhalb der Balken sichtbar

## Nachbedingungen

- Das Package ist unter der angegebenen Version auf der Registry abrufbar
- Im zweiten Projekt sind beide Packages unter `node_modules` installiert
- Die animierten Balken werden korrekt im Browser gerendert

## Beispiel

**Komponenten-API (`BarGraph`):**

```jsx
<BarGraph
  data={[
    { label: "Jan", value: 30 },
    { label: "Feb", value: 55 },
    { label: "Mar", value: 42 },
  ]}
  color="#4f46e5"
  animationDuration={800}
/>
```

**Installation im Konsumenten-Projekt:**

```bash
npm install bargraph-component
npm install <partner-package-name>
```

**Einbindung:**

```jsx
import { BarGraph } from 'bargraph-component'
import { PieChart } from '<partner-package-name>'
```

## Alternative Abläufe

- **GitHub Packages statt npmjs**: `package.json` enthält `"publishConfig": { "registry": "https://npm.pkg.github.com" }`, Authentifizierung via `.npmrc`
- **Lokales Testen vor Publish**: `npm link` im Package-Verzeichnis, dann `npm link <package-name>` im Konsumenten-Projekt
- **Leere Daten**: Komponente zeigt den Text "Keine Daten vorhanden"

## Ausnahmen

- Fehlt `peerDependencies` für React, kann es zu doppelten React-Instanzen kommen → Build schlägt fehl oder Hooks werfen Fehler
- Fehlt der `dist/`-Ordner beim Publish (`.npmignore` falsch konfiguriert) → Package ist nicht lauffähig
- Versionskonflikte mit dem Lernpartner-Package → mit `npm ls` prüfen und ggf. `overrides` in `package.json` setzen
