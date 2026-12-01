# Installation und Inbetriebnahme

## 1. Was installiert wird

Dieses Repository enthält aktuell ein Dashboard, Agentenprofile, eine Skill-Registry, Konfigurationsbeispiele, Dokumentation und Scaffold-Tests. Es enthält **noch keine vollständige ausführbare NClaw-Nexus-Agentenruntime**. Die Installation richtet die Entwicklungsumgebung ein und prüft das vorhandene Scaffold; sie aktiviert keine Agenten und verbindet keine KI-Provider.

## 2. Systemanforderungen

| Komponente | Anforderung |
|---|---|
| Betriebssystem | Windows 10/11, macOS oder Linux |
| Node.js | Version 20 oder neuer |
| npm | Wird mit Node.js installiert |
| Git | Für Clone und Updates |
| Speicher | Ca. 100 MB für Repository und npm-Metadaten; zusätzlicher Platz für spätere Modelle |

Node.js: https://nodejs.org/  
Git: https://git-scm.com/

## 3. Installation

### Linux / macOS

~~~bash
git clone https://github.com/roman181/NAI.git
cd NAI
bash scripts/setup.sh
~~~

### Windows PowerShell

~~~powershell
git clone https://github.com/roman181/NAI.git
cd NAI
.\scripts\setup.ps1
~~~

### Manuell

~~~bash
npm --version
node --version
cp .env.example .env
npm install
npm test
~~~

Unter Windows PowerShell statt cp:

~~~powershell
Copy-Item .env.example .env
~~~

Passe in .env nur lokale Werte an. Trage keine Schlüssel in öffentliche Dateien oder GitHub ein.

## 4. Dashboard lokal öffnen

Die Dashboard-Datei ist statisch und benötigt keinen Node-Server. Öffne index.html direkt im Browser oder starte einen lokalen statischen Server:

~~~bash
npx --yes http-server . -p 8080
~~~

Dann im Browser http://localhost:8080 öffnen. Der Befehl lädt bei Bedarf das temporäre Paket http-server über npm; alternativ kann ein vorhandener lokaler Webserver verwendet werden.

Auf dem Smartphone im selben WLAN die lokale IP-Adresse des Computers mit Port 8080 öffnen. Die Firewall muss lokale Verbindungen erlauben. Für öffentliche Nutzung GitHub Pages über die Repository-Einstellungen aktivieren.

## 5. Optionale lokale Modellumgebung

Ollama kann separat installiert werden: https://ollama.com/

Beispiel für einen lokalen Modell-Download:

~~~bash
ollama pull qwen2.5-coder:7b
~~~

Dies lädt ein Modell und benötigt je nach Modell mehrere GB Speicher. **Die aktuelle NClaw-Runtime verbindet sich noch nicht mit Ollama.** Die Variablen in .env.example dokumentieren nur vorgesehene spätere Einstellungen.

## 6. Prüfen

~~~bash
npm test
~~~

Der Testlauf prüft nur das vorhandene Bootstrap-Scaffold. Er ist kein Nachweis für eine vollständige Runtime, Agentenausführung, Sandbox-Isolation oder Produktionssicherheit.

## 7. Derzeit nicht verfügbar

- Ausführbarer Multi-Agent-Dispatcher
- Echte Agentenprozesse und Aufgabenqueue
- Live-Status, Telemetrie und Live-Logs im Dashboard
- Provider-/Ollama-Integration in die Runtime
- Federation, persistente Runtime-Memory und sichere Sandbox
- Produktionsauthentifizierung und Rollenverwaltung

Diese Teile müssen aus dem ursprünglichen, vollständigen Quellarchiv rekonstruiert und anschließend getestet werden. Die bisher verfügbare Textdatei reicht dafür nicht aus.

## 8. Fehlerbehebung

- **Node-Version zu alt:** Node.js 20+ installieren und Terminal neu öffnen.
- **Port 8080 belegt:** Einen anderen Port für den lokalen statischen Server wählen.
- **PowerShell blockiert Skript:** Das Setup direkt mit powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1 starten, sofern dies den lokalen Sicherheitsrichtlinien entspricht.
- **Tests schlagen fehl:** Node-Version prüfen und npm test erneut ausführen; Fehlerausgabe sichern.
- **Dashboard zeigt keine Live-Daten:** Das ist der aktuelle Sollzustand, da noch kein Backend existiert.
