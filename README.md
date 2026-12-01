# NClaw Nexus v3.2.0

Local-first Multi-Agent-Framework – derzeit als dokumentiertes Bootstrap-Projekt mit responsivem Dashboard.

> **Wichtiger Status:** Die ursprüngliche Projektquelle liegt nur als flacher, unvollständiger Text-Export vor. Die vollständige Runtime ist nicht rekonstruiert. Die Agenten- und Skill-Angaben sind Konfigurations-/Planungsdaten, keine Zusicherung laufender Agenten. Die UI zeigt statische Repository-Daten; sie besitzt derzeit kein Live-Backend.

## Funktionen dieses Repository-Stands

- Responsives Dashboard für Desktop, Tablet und Smartphone
- 15 Agentenprofile und 8 Skill-Bundles
- 32 einzeln benannte Skills in der Registry; die Projektbeschreibung nennt 58 Skills insgesamt
- Dokumentierte Architektur- und Sicherheitsgrenzen
- Node.js-Setup-Prüfung für Windows, Linux und macOS
- GitHub Actions CI mit Node.js 20+

## Voraussetzungen

- Node.js 20 oder neuer (inklusive npm)
- Git
- Optional: Ollama für eine spätere lokale Modellanbindung (noch nicht mit der Runtime verbunden)

## Schnellinstallation

Linux/macOS:
~~~bash
git clone https://github.com/roman181/NAI.git
cd NAI
bash scripts/setup.sh
~~~

Windows PowerShell:
~~~powershell
git clone https://github.com/roman181/NAI.git
cd NAI
.\scripts\setup.ps1
~~~

Manuelle Installation und Smartphone-/Dashboard-Hinweise: [docs/INSTALLATION.md](docs/INSTALLATION.md).

## Dashboard

- GitHub-Quelldatei: [index.html](index.html)
- Dashboard-Datei: [ui/dashboard.html](ui/dashboard.html)
- GitHub Pages (nach Aktivierung): https://roman181.github.io/NAI/

Für GitHub Pages in den Repository-Einstellungen unter Pages die Veröffentlichung über einen Branch aktivieren: Branch `main`, Ordner `/(root)`. Die Veröffentlichung muss in GitHub aktiviert sein; dieses Repository allein kann die Pages-Einstellung nicht einschalten.

## Projektstruktur

~~~text
agents/       Agentenprofile
config/       Konfigurationsloader
core/         Runtime-Einstieg (Platzhalter)
docs/         Architektur, Installation und Status
models/       Modelladapter-Grenze
sandbox/      Sandbox-Grenze
scripts/      Installations-/Prüfskripte
skills/       Skill-Registry
tests/        Scaffold-Tests
tools/        Tool-Grenze
ui/           Dashboard und UI-Server-Platzhalter
~~~

## Verfügbare Befehle

~~~bash
npm test          # Scaffold-Tests ausführen
npm start         # derzeit absichtlich Platzhalter, endet mit Statuscode 2
npm run ui        # derzeit Platzhalter-API, antwortet mit HTTP 503
~~~

## Sicherheit

- Niemals echte API-Schlüssel, .env-Dateien, Laufzeitdaten oder Workspace-Inhalte committen.
- UI- und Runtime-Platzhalter nicht als produktiven Dienst veröffentlichen.
- Node.js `vm` ist für sich allein keine sichere Sandbox.
- Vor Netzwerkexposition sind Authentifizierung, Autorisierung, Rate-Limits, Audit-Logs und ein Threat Model erforderlich.

## Lizenz

Apache-2.0. Siehe [LICENSE](LICENSE).

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Remixed using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/roman181/NAI)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/roman181/NAI)

- 🎮 [Open the project](https://go.ondev.store/roman181/NAI).
- ✨ [Remix this project](https://go.ondev.store/roman181/NAI?remix=1).
- 💻 [Explore the source](https://github.com/roman181/NAI).
- 🛠️ [Check build runs](https://github.com/roman181/NAI/actions).
- 🐛 [Report an issue](https://github.com/roman181/NAI/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/roman181).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
- 🧬 [Explore the remix source](https://github.com/roman181/NAI).
<!-- omgithub:readme:end -->
