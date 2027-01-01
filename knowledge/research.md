# Research and adoption decisions — 2027-01-01
## Content
- Fiorella & Mayer (2021), *Principles for Reducing Extraneous Processing in Multimedia Learning*, https://doi.org/10.1017/9781108894333.019. Adapt coherence, signaling, spatial and temporal alignment to silent explanations. Learning results are not evidence of viral performance.
- DSPy https://github.com/stanfordnlp/dspy (MIT) and GEPA https://github.com/gepa-ai/gepa (MIT): adopt generate/critique/reflect/revise methodology in ChatGPT; defer installing or running optimization frameworks until a real dataset and model access justify them. No automated LLM optimization was run.
- Retention, satisfying motion, replay and sharing techniques are hypotheses; measure them from actual posts rather than treating heuristic scores as predictions. Keep platform, publication age, duration, metric definition and denominator together; record missing metrics as null.
## Technical shortlist
| Dependency | Decision | Evidence | Remaining gate |
|---|---|---|---|
| Three.js | Choose for prototype | MIT https://github.com/mrdoob/three.js; modern WebGLRenderer requires WebGL2 https://threejs.org/docs/pages/WebGLRenderer | Pin version, measure browser WebGL2 compatibility and performance |
| Playwright | Choose for deterministic frame screenshots later | Apache-2.0 https://github.com/microsoft/playwright/blob/main/package.json; https://playwright.dev/docs/browsers | Test headless GPU/software fallback and frame fidelity |
| FFmpeg | Choose as external tool for encoding | LGPL/GPL depending on build https://ffmpeg.org/legal.html | Inspect installed build, codec and distribution constraints |
| Web Audio API | Choose for procedural SFX MVP | Native browser API | Validate scheduling and offline render |
| Tone.js | Defer until advanced audio needs justify it | MIT https://github.com/Tonejs/Tone.js/blob/dev/LICENSE.md | Test pinned version and memory use |
| glTF Transform | Defer until imported meshes needed | MIT https://github.com/donmccurdy/glTF-Transform | Validate loader and artifact license |
| Theatre.js, Rapier, postprocessing, GSAP | Deferred; not required for first procedural prototype | Earlier candidates, not fully audited here | Version, license, compatibility review before adoption |
No packages installed; license checks are preliminary upstream checks, not legal advice or a dependency-tree audit.
