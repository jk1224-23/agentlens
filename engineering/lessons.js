const guide = {
 "slug": "engineering",
 "title": "Agent Engineering",
 "question": "How do we build reliable agents?",
 "number": 2,
 "count": 16,
 "previous": "orchestration",
 "next": "evaluation",
 "sectionVisual": false
};
const lessons = [
 {
  "id": 0,
  "title": "Why Now?",
  "chapter": "Phase 1 of 5 · Why & What",
  "body": "<p>Two disciplines are merging. <strong>Data science teams build models</strong>; product teams build software. Agent engineering is what you need when they must work together reliably at scale.</p>\n      <p>The overlap — where you define <span class=\"hl\">what the model does</span>, <span class=\"hl\">what it can call</span>, and <span class=\"hl\">what runs around every call</span> — is the new craft of agent engineering.</p>\n      <div class=\"callout green\"><strong>Why now?</strong> LLMs crossed a capability threshold. They can follow complex instructions, call tools reliably, and reason across many steps. The bottleneck is no longer the model — it's the engineer who knows how to direct it.</div>\n      <p><span class=\"tag t-b\">Product Eng</span> <span class=\"tag t-g\">Data Science</span> <span class=\"tag t-p\">Agent Engineering</span></p>"
 },
 {
  "id": 1,
  "title": "What is Agent Engineering?",
  "chapter": "The Definition",
  "body": "<p>You write <strong>instructions</strong> (what the agent does), <strong>skills</strong> (what it can call), and <strong>hooks</strong> (what runs around every call) — not procedural code. <span class=\"hl\">The LLM is your runtime.</span></p>\n      <p>Agent engineering is the practice of building reliable, observable, and continuously improvable systems where a language model is the decision engine.</p>\n      <div class=\"callout\"><strong>Not a data scientist?</strong> You don't need to train models. <strong>Not a backend engineer?</strong> You don't write control flow. Agent engineers define behavior in language and measure it with evals.</div>\n      <p><span class=\"tag t-b\">instructions</span> <span class=\"tag t-o\">skills</span> <span class=\"tag t-p\">hooks</span> <span class=\"tag t-g\">evals</span></p>"
 },
 {
  "id": 2,
  "title": "The Engineering Mindset",
  "chapter": "Shift Your Mental Model",
  "body": "<p>Treat the LLM as your runtime. Debugging uses <span class=\"hl\">traces</span>, not stack traces. Quality is measured with <span class=\"hl\">evals</span>, not just unit tests.</p>\n      <p>Everything you know about software engineering maps to agent engineering — just with different tools for every discipline.</p>\n      <div class=\"callout orange\"><strong>The hardest shift:</strong> You can't read the LLM's source code. You can only observe its behavior. Write evals before you write instructions — define \"good\" before you try to get there.</div>\n      <p><span class=\"tag t-b\">code → prompt</span> <span class=\"tag t-g\">unit tests → evals</span> <span class=\"tag t-o\">logs → traces</span> <span class=\"tag t-p\">config → instructions</span></p>"
 },
 {
  "id": 3,
  "title": "The Agent Engineering Stack",
  "chapter": "Phase 2 of 5 · The Stack",
  "body": "<p>Every production agent has five layers. <strong>Instructions</strong> define who it is. <strong>Skills</strong> define what it can do. <strong>Hooks</strong> run around every action. <strong>Memory</strong> persists context. <strong>Guardrails</strong> keep it safe.</p>\n      <p>You build all five — not just the instructions. The quality of the full stack determines whether your agent is a demo or a product.</p>\n      <div class=\"callout purple\"><strong>Don't skip layers.</strong> Most early agents only have instructions. They fail in production because they lack hooks (no logging), memory (no context), or guardrails (no safety). Build the full stack from the start.</div>\n      <p><span class=\"tag t-b\">instructions</span> <span class=\"tag t-o\">skills</span> <span class=\"tag t-y\">hooks</span> <span class=\"tag t-g\">memory</span> <span class=\"tag t-r\">guardrails</span></p>"
 },
 {
  "id": 4,
  "title": "Writing Instructions",
  "chapter": "Layer 1: Instructions",
  "body": "<p>The system prompt is your agent's constitution. <strong>Persona</strong> sets the tone. <strong>Rules</strong> define hard constraints. <strong>Few-shot examples</strong> show the model what \"good\" looks like. <strong>Format</strong> specifies output structure.</p>\n      <p>A good system prompt is written for the worst-case input, not the average one. Every rule should survive an adversarial user.</p>\n      <div class=\"callout\"><strong>Real pattern:</strong> Start with persona → add rules → add examples → specify format. Never start with format — it anchors you before you've defined the goal.</div>"
 },
 {
  "id": 5,
  "title": "Writing Skills (Tools)",
  "chapter": "Layer 2: Skills",
  "body": "<p>Skills are functions the agent can call. The <strong>name</strong> and <strong>description</strong> are what the model reads to decide which skill to use — so they matter more than the implementation. <strong>Schema</strong> validates the arguments.</p>\n      <p>Name skills as verbs: <code>search_web</code>, not <code>web</code>. Descriptions should say <em>when</em> to use the skill, not just what it does. The model reads them like a menu.</p>\n      <div class=\"callout green\"><strong>One skill, one job.</strong> A skill that does two things is a skill the model will misuse. If a tool searches AND summarizes, split it. Composition happens in instructions, not in tool implementations.</div>\n      <p><span class=\"tag t-o\">name</span> <span class=\"tag t-b\">description</span> <span class=\"tag t-g\">schema</span> <span class=\"tag t-p\">validation</span></p>"
 },
 {
  "id": 6,
  "title": "Writing Hooks",
  "chapter": "Phase 3 of 5 · Build & Test",
  "body": "<p>Hooks are middleware. <strong>Pre-tool hooks</strong> run before every skill call — validate, log, rate-limit, check policy. <strong>Post-tool hooks</strong> run after — sanitize output, check PII, record cost. <strong>On-error hooks</strong> handle failures.</p>\n      <p>A pre-hook can reject a tool call entirely, returning a denial reason that gets added back to the model's context. The model then reasons about the rejection and tries another approach.</p>\n      <div class=\"callout orange\"><strong>Hooks are not optional in production.</strong> Without a pre-hook you can't rate-limit. Without a post-hook you can't catch PII leaks. Hooks are where operational requirements live — separate from your business logic.</div>\n      <p><span class=\"tag t-y\">pre-hook</span> <span class=\"tag t-y\">post-hook</span> <span class=\"tag t-r\">reject</span> <span class=\"tag t-g\">on-error</span></p>"
 },
 {
  "id": 7,
  "title": "Memory Types",
  "chapter": "Layer 4: Memory",
  "body": "<p>Start with <strong>in-context</strong> (conversation history). Hit the limit → add a <strong>vector store</strong> for docs. Users keep re-explaining preferences → add <strong>episodic memory</strong>. Agent repeats mistakes → fix it in <strong>procedural</strong> (update the system prompt).</p>\n      <p>Each ring is more expensive than the one inside it. Start at the center and move outward only when you hit a real limit.</p>\n      <div class=\"callout green\"><strong>The most common mistake:</strong> jumping to vector stores before filling the context window. In-context memory is fast, consistent, and free. Only add complexity when the simple version fails.</div>\n      <p><span class=\"tag t-b\">in-context</span> <span class=\"tag t-g\">vector</span> <span class=\"tag t-p\">episodic</span> <span class=\"tag t-o\">procedural</span></p>"
 },
 {
  "id": 8,
  "title": "Testing Agents",
  "chapter": "Testing",
  "body": "<p>Test at every layer. <strong>Unit-test</strong> each tool function in isolation. <strong>Integration-test</strong> the agent with mocked tools. <strong>Evals</strong> score real outputs against a golden dataset — catch prompt regressions before users do.</p>\n      <p>The base of the pyramid is the widest: many fast unit tests. Evals at the top are expensive but essential — they're the only way to know if a prompt change improved things or not.</p>\n      <div class=\"callout\"><strong>Eval-driven development:</strong> Write three evals before changing your system prompt. Run them after. If two improve and one regresses, you have a decision to make — not a guess.</div>\n      <p><span class=\"tag t-g\">unit tests</span> <span class=\"tag t-b\">integration</span> <span class=\"tag t-r\">evals</span></p>"
 },
 {
  "id": 9,
  "title": "The Lifecycle",
  "chapter": "The Loop",
  "body": "<p>The loop never stops. <strong>Build → Test → Ship → Observe → Refine → Build again.</strong></p>\n      <p>Real example: Week 1: wrote instructions. Week 2: eval 3.1/5. Week 3: rewrote tone rules → 3.9/5. Week 4: shipped to 10%. Week 5: new failure found in traces → back to Build.</p>\n      <div class=\"callout purple\"><strong>The loop is the product.</strong> Your agent isn't done when it ships — it's done when you stop improving it. Teams that invest in the observe and refine steps ship better agents faster than teams that rebuild from scratch.</div>"
 },
 {
  "id": 10,
  "title": "Shipping Agents",
  "chapter": "Phase 4 of 5 · Ship & Observe",
  "body": "<p>Version your prompts like code. Roll out gradually — 10% canary first. An <strong>automated eval gate</strong> blocks promotion if accuracy drops. Rollback is instant because you kept the previous version.</p>\n      <p>Prompt changes are code changes. They deserve the same rigor: review, testing, staged rollout, and rollback capability.</p>\n      <div class=\"callout\"><strong>Never ship without a rollback plan.</strong> An agent that hallucinates at 100% traffic is a production incident. A canary at 10% gives you 90% protection while you validate real behavior with real users.</div>\n      <p><span class=\"tag t-b\">dev</span> <span class=\"tag t-g\">staging</span> <span class=\"tag t-y\">canary 10%</span> <span class=\"tag t-o\">prod 100%</span></p>"
 },
 {
  "id": 11,
  "title": "Observing Agents",
  "chapter": "Observability",
  "body": "<p><strong>Traces</strong> show you exactly what happened. <strong>Metrics</strong> aggregate patterns across thousands of calls. <strong>Sparklines</strong> show trends over time. <strong>User feedback</strong> closes the loop.</p>\n      <p>If you can't see it, you can't fix it. Every agent in production needs traces on day one — not as an afterthought when something breaks.</p>\n      <div class=\"callout green\"><strong>The trace is your debugger.</strong> When an agent does something unexpected, you open the trace and follow the reasoning: which LLM call produced which output, which tool was called with what arguments, where the reasoning went wrong.</div>\n      <p><span class=\"tag t-b\">traces</span> <span class=\"tag t-g\">metrics</span> <span class=\"tag t-p\">trends</span> <span class=\"tag t-o\">feedback</span></p>"
 },
 {
  "id": 12,
  "title": "Refining Agents",
  "chapter": "Continuous Improvement",
  "body": "<p>Prompt iteration is engineering, not guessing. <strong>Form a hypothesis</strong> (\"the agent hallucinates citations because the instruction doesn't require grounding\"). <strong>Test it in evals</strong>. <strong>Ship only if the score improves.</strong></p>\n      <p>The tightest teams run this cycle in days, not weeks. Each loop adds 0.2–0.5 points to an eval score that users actually feel.</p>\n      <div class=\"callout orange\"><strong>Without evals, refinement is superstition.</strong> You think you made it better. With evals, you know. Track score history like a dashboard — every prompt change gets a data point.</div>"
 },
 {
  "id": 13,
  "title": "Guardrails",
  "chapter": "Phase 5 of 5 · Govern & Principles",
  "body": "<p>Guardrails are not optional in production. <strong>Input validation</strong> catches prompt injection and policy violations before the model sees them. <strong>Output validation</strong> checks for PII, hallucinations, and unsafe content before the user sees the response.</p>\n      <p>A guardrail that never fires is still doing its job. Its presence deters attempts and provides an audit trail when something slips through.</p>\n      <div class=\"callout\"><strong>Layered defense:</strong> Input guardrails protect the model. Output guardrails protect the user. Error handling protects the system. You need all three — they catch different failure modes.</div>\n      <p><span class=\"tag t-r\">input guardrail</span> <span class=\"tag t-b\">agent LLM</span> <span class=\"tag t-r\">output guardrail</span></p>"
 },
 {
  "id": 14,
  "title": "8 Thumb Rules",
  "chapter": "Principles",
  "body": "<p>Eight rules that experienced agent engineers follow. They seem obvious in hindsight. Burn them in before you start.</p>\n      <p><strong style=\"color:var(--blue)\">① Start simple</strong> — Build the dumbest thing that could work first.<br>\n         <strong style=\"color:var(--green)\">② Measure first</strong> — Run evals before making any change.<br>\n         <strong style=\"color:var(--orange)\">③ One skill, one job</strong> — Never let a tool do two things.<br>\n         <strong style=\"color:var(--purple)\">④ Write for worst-case</strong> — Your instructions survive adversarial users.<br>\n         <strong style=\"color:var(--red)\">⑤ Gate irreversible actions</strong> — Confirm before deleting, sending, or paying.<br>\n         <strong style=\"color:var(--yellow)\">⑥ Budget tokens like money</strong> — Every token has a cost and a limit.<br>\n         <strong style=\"color:var(--blue)\">⑦ Version everything</strong> — Prompts are code; treat them that way.<br>\n         <strong style=\"color:var(--green)\">⑧ Evals are the product</strong> — If you can't measure quality, you can't ship safely.</p>"
 },
 {
  "id": 15,
  "title": "What's Next?",
  "chapter": "Continue Learning",
  "body": "<p>You can build agents. Two more guides complete the picture — one on how agents coordinate at scale, one on how to measure and continuously improve them.</p>\n      <div class=\"callout purple\"><strong>→ <a href=\"../orchestration/\" style=\"color:var(--purple)\">Orchestration Patterns</a></strong> — 10 patterns for multi-agent systems, from Orchestrator-Worker to Human-in-the-Loop, each with a live animated diagram.</div>\n      <div class=\"callout green\"><strong>→ <a href=\"../evaluation/\" style=\"color:var(--green)\">Evals &amp; Quality</a></strong> — From shipping on vibes to measurable, continuously improving agents. How to write evals, run them in CI, and catch regressions before users do.</div>\n      <p><span class=\"tag t-b\">orchestration</span> <span class=\"tag t-g\">evals</span> <span class=\"tag t-p\">multi-agent</span></p>"
 }
];
