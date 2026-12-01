# NClaw Nexus v3.2.0

A local-first multi-agent assistant framework concept, prepared from the supplied project specification.

> **Implementation status:** The uploaded `tt.txt` is a flattened text export with project descriptions and fragments of a file-generation script, not a clean, complete source tree. This repository starts with a documented bootstrap and preserves the original export under `docs/ORIGINAL_SOURCE.txt` once it is added. The full runtime is not yet reconstructed or verified. Do not treat described features as implemented guarantees.

## Intended capabilities

- 15 specialist agents and a central dispatcher
- 58 modular skills in 8 bundles
- token/economy budgets and context handoff
- Sandmann inspection and quarantine workflow
- persistent memory and retrieval
- explicit approval gates for side-effecting actions
- Ollama-first model routing with optional cloud fallback
- optional web UI, Telegram bridge and federation sync
- Termux-aware thermal and battery safeguards

## Layout

```text
agents/       Agent profiles
config/       Environment configuration
core/         Orchestration and policy gates
docs/         Architecture and implementation notes
memory/       Memory module boundary
models/       Model adapters
sandbox/      Inspection and quarantine boundary
skills/       Skill registry
state/        Runtime state (not committed)
tests/        Automated tests
tokenguard/   Token accounting and handoff
tools/        Workspace tools
ui/           Local web interface
workspace/    Sandboxed workspace
```

## Requirements

- Node.js 20+
- npm
- Optional: Ollama for local inference

## Setup

```bash
git clone https://github.com/roman181/NAI.git
cd NAI
cp .env.example .env
npm install
npm test
```

The runtime entry point is intentionally a placeholder until the original source modules can be recovered. See [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md).

## Security

Do not expose the placeholder UI publicly. Never commit API keys, runtime memory, state files or workspace data. Node.js `vm` alone is not a hardened security boundary.

## License

Apache-2.0. See [LICENSE](LICENSE).
