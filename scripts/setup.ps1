$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "NClaw Nexus - Setup-Pruefung" -ForegroundColor Cyan

$node = Get-Command node -ErrorAction SilentlyContinue
$npm = Get-Command npm -ErrorAction SilentlyContinue
if (-not $node -or -not $npm) {
  throw "Node.js 20+ inklusive npm installieren: https://nodejs.org/"
}

$nodeVersion = [version](node -p "process.versions.node")
if ($nodeVersion.Major -lt 20) {
  throw "Node.js 20+ erforderlich. Gefunden: $nodeVersion"
}

Write-Host "Node: $(node --version)"
Write-Host "npm:  $(npm --version)"

if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Write-Host ".env wurde aus .env.example angelegt. Bitte lokale Werte pruefen."
} else {
  Write-Host ".env existiert bereits - wird nicht ueberschrieben."
}

npm install
if ($LASTEXITCODE -ne 0) { throw "npm install fehlgeschlagen." }
npm test
if ($LASTEXITCODE -ne 0) { throw "npm test fehlgeschlagen." }

Write-Host ""
Write-Host "Setup-Pruefung abgeschlossen." -ForegroundColor Green
Write-Host "Dashboard: index.html im Browser oeffnen."
Write-Host "Hinweis: Die Agentenruntime ist noch nicht implementiert."
Write-Host "Siehe docs/IMPLEMENTATION_STATUS.md und docs/INSTALLATION.md."
