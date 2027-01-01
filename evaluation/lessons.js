const guide = {
 "slug": "evaluation",
 "title": "Evals & Quality",
 "question": "How do we measure agent quality?",
 "number": 3,
 "count": 15,
 "previous": "engineering",
 "next": "memory",
 "sectionVisual": false
};
const lessons = [
 {
  "id": 0,
  "title": "Why Measure?",
  "chapter": "Phase 1 of 5 · The Measurement Problem",
  "body": "<p>Every engineer who ships an agent eventually ships a bad one. <strong>Not because the model is broken</strong> — but because they couldn't tell the difference between a good output and a bad one until a user did.</p>\n      <p>Evals are how you <span class=\"hl\">define \"good\" before you ship</span>, catch regressions before users do, and turn prompt engineering from guesswork into engineering.</p>\n      <div class=\"callout\"><strong>The core problem:</strong> Agents are non-deterministic. The same input produces different outputs on different runs. Without evals you can't tell if a change helped, hurt, or did nothing. You're flying blind.</div>\n      <p><span class=\"tag t-r\">ship by vibes</span> <span class=\"tag t-g\">ship by evals</span></p>"
 },
 {
  "id": 1,
  "title": "What is an Eval?",
  "chapter": "The Definition",
  "body": "<p>An eval is a repeatable test that scores agent behavior. It has three parts: an <strong>input</strong> (the prompt or scenario), an <strong>expected</strong> (what good looks like), and a <strong>scorer</strong> (the function that compares actual to expected).</p>\n      <p>You run hundreds of evals at once. The aggregate score tells you whether the agent improved, regressed, or stayed flat — across a representative slice of real inputs.</p>\n      <div class=\"callout blue\"><strong>Evals ≠ unit tests.</strong> Unit tests check deterministic code. Evals check probabilistic behavior — the score is a distribution, not a pass/fail. An agent with 4.1/5.0 is better than one with 3.8/5.0, even if both \"pass.\"</div>\n      <p><span class=\"tag t-b\">input</span> <span class=\"tag t-g\">expected</span> <span class=\"tag t-o\">scorer</span> <span class=\"tag t-p\">score</span></p>"
 },
 {
  "id": 2,
  "title": "The Eval Mindset",
  "chapter": "Shift Your Mental Model",
  "body": "<p>Eval-driven development: <strong>write evals before you write the prompt</strong>. Define what \"good\" looks like first. Then try to get there. This forces you to be specific about your goals before you can drift.</p>\n      <p>Every prompt change is a hypothesis: \"I think this change will improve accuracy on citation tasks.\" Evals prove or disprove it. No hypothesis, no change.</p>\n      <div class=\"callout orange\"><strong>The hardest shift:</strong> Accepting that your intuition is unreliable. The model often surprises you — a change that \"feels\" better sometimes scores worse. Evals are the only source of truth.</div>\n      <p><span class=\"tag t-b\">hypothesis</span> <span class=\"tag t-g\">eval</span> <span class=\"tag t-o\">measure</span> <span class=\"tag t-p\">decide</span></p>"
 },
 {
  "id": 3,
  "title": "Four Eval Types",
  "chapter": "Phase 2 of 5 · The Eval Stack",
  "body": "<p>Like software testing, evals form a pyramid. <strong>Unit evals</strong> test a single tool or function in isolation — fast and cheap. <strong>Integration evals</strong> test agent sub-flows. <strong>End-to-end evals</strong> score a complete interaction. <strong>Human evals</strong> catch what automation misses.</p>\n      <p>Run more at the bottom, fewer at the top. The pyramid shape is intentional: cheap tests give you fast feedback; expensive tests give you ground truth.</p>\n      <div class=\"callout\"><strong>Don't skip the base.</strong> Teams that only do human evals get ground truth — slowly, expensively, and too late to catch regressions. Automate the base of the pyramid first.</div>\n      <p><span class=\"tag t-g\">unit</span> <span class=\"tag t-b\">integration</span> <span class=\"tag t-o\">e2e</span> <span class=\"tag t-p\">human</span></p>"
 },
 {
  "id": 4,
  "title": "Golden Datasets",
  "chapter": "The Foundation",
  "body": "<p>A golden dataset is a curated set of (input, expected output) pairs that represent the full range of your agent's use cases. <strong>Easy cases, hard cases, edge cases, adversarial inputs.</strong> It's the reference your scorer compares against.</p>\n      <p>The dataset is a living artifact. Add new cases every time a user reports an unexpected failure. After 50 runs, you have a regression suite that catches real production issues before they ship.</p>\n      <div class=\"callout blue\"><strong>Start with 20 examples.</strong> Not 2000. A small, well-curated golden set catches most regressions. Add real failures as you discover them. Quality beats quantity every time.</div>\n      <p><span class=\"tag t-g\">easy cases</span> <span class=\"tag t-b\">edge cases</span> <span class=\"tag t-r\">adversarial</span></p>"
 },
 {
  "id": 5,
  "title": "Scorers & Judges",
  "chapter": "How Scoring Works",
  "body": "<p>Three scorer types exist. <strong>Rule-based</strong> scorers are exact — regex, JSON schema validation, substring match. Use them when output format is deterministic. <strong>Model-based (LLM-as-Judge)</strong> scorers evaluate semantics — quality, helpfulness, tone. <strong>Human scorers</strong> are the ground truth for ambiguous cases.</p>\n      <p>Stack them: rule-based catches format failures cheaply; LLM judges evaluate quality at scale; human review validates your judge calibration.</p>\n      <div class=\"callout orange\"><strong>Calibrate your judge.</strong> An LLM judge that consistently scores 4.8/5.0 isn't useful — you can't see improvement. Run human labels on 50 examples and check the judge agrees. If correlation is below 0.8, fix the rubric first.</div>\n      <p><span class=\"tag t-g\">rule-based</span> <span class=\"tag t-b\">LLM judge</span> <span class=\"tag t-p\">human</span></p>"
 },
 {
  "id": 6,
  "title": "Unit Evals",
  "chapter": "Phase 3 of 5 · Writing Evals",
  "body": "<p>A unit eval tests a single skill or tool call. Give it a specific input, run it in isolation, compare the actual output to an expected schema or value. <strong>Fast, deterministic, and cheap to run in CI.</strong></p>\n      <p>Unit evals catch: wrong tool selected, malformed arguments, broken output schema, unexpected error paths. They don't catch reasoning failures — that's what integration evals are for.</p>\n      <div class=\"callout\"><strong>Write one unit eval per edge case, not per feature.</strong> The goal is coverage of the input space, not coverage of the code. Ask: \"what inputs would break this tool?\" Then write evals for those.</div>\n      <p><span class=\"tag t-b\">input</span> <span class=\"tag t-o\">tool call</span> <span class=\"tag t-g\">actual output</span> <span class=\"tag t-p\">schema check</span></p>"
 },
 {
  "id": 7,
  "title": "End-to-End Evals",
  "chapter": "Holistic Testing",
  "body": "<p>An end-to-end eval runs a complete multi-turn interaction — user message, agent response, tool calls, follow-ups — and scores the final result holistically. <strong>It's the closest thing to a real user experience.</strong></p>\n      <p>E2E evals catch: reasoning failures, wrong tool sequences, coherence breakdowns, context loss between turns. They're expensive to run but irreplaceable for catching production issues before they reach users.</p>\n      <div class=\"callout orange\"><strong>Trace every e2e eval.</strong> When an e2e eval fails, you need the full trace to understand why. Log every LLM call, every tool invocation, every intermediate result. Debugging without traces is guessing.</div>\n      <p><span class=\"tag t-b\">multi-turn</span> <span class=\"tag t-o\">tool sequence</span> <span class=\"tag t-g\">holistic score</span></p>"
 },
 {
  "id": 8,
  "title": "LLM-as-Judge",
  "chapter": "Semantic Scoring",
  "body": "<p>An LLM judge receives the agent's output plus a rubric and returns a structured score. <strong>Rubric dimensions might include:</strong> factual accuracy, helpfulness, conciseness, safety, and tone. Each dimension gets a score and a rationale.</p>\n      <p>The judge is itself a prompt — and it can be improved. A better rubric produces more consistent, more accurate scores. Treat your judge prompt with the same rigor as your agent prompt.</p>\n      <div class=\"callout purple\"><strong>Use a stronger model as judge.</strong> If your agent runs on Claude Haiku, judge with Claude Sonnet. The judge needs to be capable of catching the agent's errors — it can't if it makes the same errors. The cost is worth it.</div>\n      <p><span class=\"tag t-b\">rubric</span> <span class=\"tag t-g\">score per dimension</span> <span class=\"tag t-p\">rationale</span></p>"
 },
 {
  "id": 9,
  "title": "Eval Infrastructure",
  "chapter": "Phase 4 of 5 · Running & Interpreting",
  "body": "<p>Evals that run manually are evals that don't run. <strong>Wire evals into CI/CD.</strong> Every prompt change triggers the eval suite. A score drop below your threshold blocks deployment. Green evals merge automatically.</p>\n      <p>The eval gate is your quality contract. It doesn't need to be perfect — it needs to run consistently. An 80% reliable gate is infinitely better than no gate.</p>\n      <div class=\"callout\"><strong>Three-layer pipeline:</strong> Fast unit evals run on every PR (seconds). Integration evals run on merge to main (minutes). Full e2e evals run nightly (hours). You get fast feedback on small changes and deep validation before release.</div>\n      <p><span class=\"tag t-b\">PR trigger</span> <span class=\"tag t-g\">eval runner</span> <span class=\"tag t-o\">gate</span> <span class=\"tag t-r\">block/deploy</span></p>"
 },
 {
  "id": 10,
  "title": "Reading Results",
  "chapter": "Interpretation",
  "body": "<p>An overall score is a headline — drill into the dimensions. <strong>Which categories regressed?</strong> Which improved? A prompt change that lifts accuracy by 0.3 but drops safety by 0.4 is not an improvement.</p>\n      <p>Track score history like a dashboard. Every eval run gets a data point. After 20 runs you'll see the trend: are you improving, plateauing, or oscillating? Oscillation means your prompt changes aren't grounded in the data.</p>\n      <div class=\"callout blue\"><strong>Watch the tail.</strong> Average scores can hide catastrophic failures. A 4.1/5.0 average with a 5% failure rate at 0.0/5.0 is a serious production risk. Always check the score distribution, not just the mean.</div>\n      <p><span class=\"tag t-g\">per-category</span> <span class=\"tag t-b\">trend</span> <span class=\"tag t-r\">tail failures</span></p>"
 },
 {
  "id": 11,
  "title": "Regression Detection",
  "chapter": "Catching Regressions",
  "body": "<p>A regression is when a previously passing eval now fails. <strong>Regressions are the most important signal in agent development.</strong> They mean something that worked is broken — and you know exactly when it broke (the last prompt change).</p>\n      <p>Set a regression threshold: if any category drops by more than 0.2 points versus the baseline, block the change. Tight thresholds catch small regressions early, before they compound into large failures in production.</p>\n      <div class=\"callout red\"><strong>Regressions in style, not just accuracy.</strong> Agents regress on tone, format, verbosity, and language consistency just as often as on factual accuracy. Include stylistic dimensions in your rubric or style regressions will slip through.</div>\n      <p><span class=\"tag t-r\">regression</span> <span class=\"tag t-y\">threshold</span> <span class=\"tag t-g\">baseline</span></p>"
 },
 {
  "id": 12,
  "title": "Eval-Driven Development",
  "chapter": "Phase 5 of 5 · The Quality Loop",
  "body": "<p>The loop is: <strong>Observe → Hypothesize → Eval → Change → Measure → Repeat.</strong> You observe a failure mode (from traces, user feedback, or a failing eval). You hypothesize a cause. You write a new eval that captures it. You change the prompt. You measure whether the score improved.</p>\n      <p>This is tight. The best teams run this loop in a day. Most teams run it in a week. The difference is eval infrastructure — teams with fast, reliable evals iterate faster.</p>\n      <div class=\"callout\"><strong>The loop is compounding.</strong> Each pass through the loop produces a better agent AND a better eval suite. After 20 loops, you have both a high-quality agent and a test suite that protects it. The first loop is the hardest. The tenth is fast.</div>"
 },
 {
  "id": 13,
  "title": "8 Eval Rules",
  "chapter": "Principles",
  "body": "<p>Eight rules experienced teams follow. Violate them and you'll rediscover why they exist.</p>\n      <p><strong style=\"color:var(--green)\">① Define before you build</strong> — Write evals before writing the prompt.<br>\n         <strong style=\"color:var(--blue)\">② Start with 20 examples</strong> — Not 2000. Quality beats quantity.<br>\n         <strong style=\"color:var(--orange)\">③ Calibrate your judge</strong> — Validate LLM judges against human labels.<br>\n         <strong style=\"color:var(--purple)\">④ Gate on score, not on pass/fail</strong> — Scores are distributions.<br>\n         <strong style=\"color:var(--red)\">⑤ Never delete failing evals</strong> — They represent real failures you fixed.<br>\n         <strong style=\"color:var(--yellow)\">⑥ Watch the tail</strong> — Average scores hide catastrophic failures.<br>\n         <strong style=\"color:var(--green)\">⑦ Add one eval per bug</strong> — Every production failure gets a regression test.<br>\n         <strong style=\"color:var(--blue)\">⑧ Evals are the product</strong> — A high-quality eval suite is your competitive moat.</p>"
 },
 {
  "id": 14,
  "title": "What's Next?",
  "chapter": "Continue Learning",
  "body": "<p>You can measure agents. Now combine this with the engineering and orchestration foundations to ship reliable, continuously improving systems at scale.</p>\n      <p>The three guides form a complete picture: <strong>Orchestration</strong> (how agents coordinate), <strong>Engineering</strong> (how to build them), <strong>Evals</strong> (how to know they're good).</p>\n      <div class=\"callout purple\"><strong>→ <a href=\"../orchestration/\" style=\"color:var(--purple)\">Orchestration Patterns</a></strong> — 10 animated patterns for multi-agent systems. When a single agent can't do the job.</div>\n      <div class=\"callout blue\"><strong>→ <a href=\"../engineering/\" style=\"color:var(--blue)\">Agent Engineering</a></strong> — From writing your first system prompt to shipping production agents.</div>"
 }
];
