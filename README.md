# Riffat AI Motion Studio
Content-first true-3D browser animation ecosystem, no required voice-over. Six categories are tags, not restrictions. All techniques are available for every script.
## Current working module
Content Foundation v0.3. Use Node.js (no npm dependencies) to run:
```sh
node tests/content.test.mjs
node content-engine/evaluate.mjs path/to/script.json
```
Review every technique in database/techniques.json (apply or skip, with reason), fill script-template.json, and enter evidence-backed scores and gate statuses. The program validates structure, arithmetic and gates; it does not judge creative quality, verify facts or predict virality itself. A prototype approval is not publication approval.
Read SKILL.md, knowledge/research.md and ROADMAP.md. No rendering engine or actual hardware benchmark yet. Public Git is for code/specifications; keep secrets, unreleased campaigns and restricted assets private.

## Next: browser benchmark
Open [benchmark instructions](benchmark/README.md). [Benchmark HTML](benchmark/index.html) uses pinned Three.js r180 via CDN. JavaScript syntax verified; browser/runtime and hardware performance remain untested. Example script: [Which cube is bigger?](content-engine/examples/which-cube.json) (85.5, blocked pending three gates).
