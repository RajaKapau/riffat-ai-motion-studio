# Riffat AI Motion Studio — Foundation v0.3

## Mission
Produce engaging true-3D short-form animations using browser-based rendering, without voice-over dependency. Default format: vertical 9:16, 1080x1920, 15–30 seconds. ChatGPT-first; no paid services or GPU rental without approval.

## Content categories
Curiosity & Illusion; Educational Explainer; Transformation; Comparison; Satisfying; Perfect Loop. Categories are nonexclusive and never restrict performance techniques.

## Workflow
Research topic and sources → generate script → evaluate immediately → select cross-category enhancements → revise and rescore (default maximum two rounds) → verify facts, rights, silent clarity, timeline and feasibility → production → visual/audio/technical QC → export → learn from actual performance.

## Universal performance toolkit
Review every technique in database/techniques.json (30 techniques); record apply or skip plus a substantive reason, regardless of category. Use techniques only when they benefit content; never force them at the expense of clarity or accuracy. The registry is a hypothesis-driven working library, not a proven virality formula.

## Scoring
Rate each criterion 0–10; weighted score out of 100: hook 20, retention 20, payoff 15, visual potential 10, shareability 10, silent clarity 10, originality 5, loopability 5, feasibility 5. Scores are hypotheses, not viral probabilities. 90+ priority; 85–89 eligible; 75–84 optimize; 60–74 revise; below 60 reject. Mandatory gates override score: factual accuracy, asset rights, silent comprehension, coherent timeline, technical feasibility.

## Engineering
Candidate stack: Three.js/WebGL, Web Audio API, Tone.js, browser frame capture and FFmpeg. Audit licenses and compatibility before adoption. Benchmark local hardware before setting complexity budgets. Use shared components across categories.

## Persistence
GitHub stores public code, specs, templates and tests. Private media and sensitive analytics stay outside public Git. Never commit credentials or restricted assets.

## Execution
Use content-engine/script-template.json. Run `node content-engine/evaluate.mjs path/to/script.json` after the script is reviewed. Run `node tests/content.test.mjs` for deterministic regression tests. The evaluator checks structure, arithmetic, and reviewer-declared gates; it does not independently judge the script, validate factual evidence or predict audience behavior. Compare revisions using specific evidence. Keep the decision blocked if any gate is pending or failed. Prototype approval is distinct from publication approval.

## Status
Content Foundation v0.3 implemented, with 12 synthetic regression tests passing locally. See knowledge/research.md and ROADMAP.md. Real script review, audience calibration, dependency compatibility, browser benchmark, and rendering engine remain pending.
