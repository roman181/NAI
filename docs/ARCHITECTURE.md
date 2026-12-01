# Architecture overview

| Component | Intended responsibility |
|---|---|
| agents | Specialist agent identities and budgets |
| core/dispatcher.js | Route tasks to agents and skill bundles |
| core/economy.js | Enforce per-agent token budgets |
| core/gate.js / core/ethos.js | Classify actions and enforce policy |
| sandbox/sandmann.js | Static inspection and quarantine |
| memory/store.js | Persistent facts and retrieval |
| tools/executor.js | Workspace-scoped file operations |
| tokenguard/guard.js | Token accounting and context handoff |
| core/federation.js | Synchronize state between nodes |
| tools/healer.js | Backups, retries and hardware checks |
| models/adapter.js | Ollama and optional cloud providers |
| ui/ | Local browser interface and API |

These are intended design responsibilities described in the supplied specification, not a claim that the modules are implemented.
