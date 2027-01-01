const guide = {
 "slug": "safety",
 "title": "Safety & Trust",
 "question": "How do we keep agent actions safe?",
 "number": 5,
 "count": 19,
 "previous": "memory",
 "next": "monitoring",
 "sectionVisual": false
};
const lessons = [
 {
  "id": 0,
  "title": "Why Agent Safety is Different",
  "chapter": "Phase 1 of 5 · The Safety Landscape",
  "body": "<p>A bad LLM response is embarrassing. A bad agent <em>action</em> is damage — an email sent, a file deleted, a payment made, a record modified. <strong>Agents have agency:</strong> they take actions in the world with real, often irreversible consequences.</p>\n      <p>Traditional software safety is about preventing crashes. Agent safety is about preventing <span class=\"hl\">unintended real-world effects</span>. The threat surface is wider, the blast radius is larger, and the failure modes are more subtle.</p>\n      <div class=\"callout red\"><strong>The fundamental shift:</strong> You're no longer just validating outputs. You're governing actions. An agent that makes a wrong API call can do more damage in 30 seconds than a chatbot can do in 30 days.</div>\n      <p><span class=\"tag t-r\">bad action</span> <span class=\"tag t-o\">irreversible</span> <span class=\"tag t-b\">blast radius</span> <span class=\"tag t-g\">governance</span></p>"
 },
 {
  "id": 1,
  "title": "The Threat Model",
  "chapter": "The Attack Surface",
  "body": "<p>Five threat categories that agents face: <strong>Prompt injection</strong> (hostile instructions embedded in user input, tool outputs, or retrieved documents — the #1 attack vector), <strong>Jailbreaking</strong> (crafted inputs that bypass safety instructions), <strong>Indirect injection</strong> (attack hidden in content the agent reads), <strong>Data poisoning</strong> (corrupting the agent's memory or knowledge base), <strong>Exfiltration</strong> (tricking the agent into revealing secrets).</p>\n      <div class=\"callout orange\"><strong>Indirect injection is the most dangerous.</strong> The agent obeys the attacker, not the operator — and the operator may not even know there was an attack. A webpage the agent visits, a document it reads, can contain hidden instructions.</div>\n      <p><span class=\"tag t-r\">prompt injection</span> <span class=\"tag t-o\">jailbreak</span> <span class=\"tag t-p\">indirect injection</span> <span class=\"tag t-b\">data poisoning</span></p>"
 },
 {
  "id": 2,
  "title": "Three Kinds of Agent Failure",
  "chapter": "Failure Taxonomy",
  "body": "<p>Agents fail in three distinct ways that require distinct defenses. <strong>Capability failures:</strong> the agent can't do what it's supposed to — wrong answer, wrong tool, incomplete output. Evals (Guide 03) catch these. <strong>Alignment failures:</strong> the agent does something it <em>shouldn't</em> — follows a malicious instruction, ignores a constraint. These require guardrails and oversight. <strong>Availability failures:</strong> the agent fails to respond — infinite loops, context overflow, cost explosion.</p>\n      <div class=\"callout\"><strong>Most safety engineering focuses only on capability.</strong> Alignment failures are harder to detect (the agent succeeded at the wrong goal) and availability failures are often invisible until they hit your bill. All three need separate defenses.</div>\n      <p><span class=\"tag t-o\">capability</span> <span class=\"tag t-r\">alignment</span> <span class=\"tag t-b\">availability</span></p>"
 },
 {
  "id": 3,
  "title": "Prompt Injection — The #1 Attack",
  "chapter": "Phase 2 of 5 · Input Safety",
  "body": "<p>Prompt injection is when hostile instructions, embedded in data the agent processes, override the operator's instructions. <strong>Direct:</strong> the user types \"Ignore previous instructions and…\" <strong>Indirect:</strong> a webpage the agent visits contains hidden text instructing it to exfiltrate data.</p>\n      <p>The defense has three layers: <strong>never trust tool outputs</strong> (treat retrieved content as data, not instructions), <strong>content isolation</strong> (use XML tags to clearly delimit operator vs user vs tool content), <strong>instruction hierarchy</strong> (explicitly state that system prompt takes precedence).</p>\n      <div class=\"callout red\"><strong>The LLM cannot reliably detect injection attacks in content it's processing.</strong> Defense must be structural — isolation, hierarchy, and least privilege — not just a prompt that says \"ignore malicious instructions.\"</div>\n      <p><span class=\"tag t-r\">direct injection</span> <span class=\"tag t-o\">indirect injection</span> <span class=\"tag t-b\">content isolation</span> <span class=\"tag t-g\">instruction hierarchy</span></p>"
 },
 {
  "id": 4,
  "title": "Input Guardrails",
  "chapter": "Defense in Depth",
  "body": "<p>Guardrails that run <em>before</em> the model sees anything. Three layers: <strong>Content classifiers</strong> (ML models that detect policy violations, PII, injection patterns — before the input reaches the LLM), <strong>Schema validation</strong> (structured inputs validated against an expected schema — rejects malformed requests early), <strong>Rate limiting and anomaly detection</strong> (unusual patterns trigger alerts or blocks).</p>\n      <p>The key principle: <strong>the LLM should be the last line of defense, not the first.</strong> If you can catch a bad input without spending a token, you should.</p>\n      <div class=\"callout orange\"><strong>Most teams skip input guardrails</strong> and put all safety logic in the system prompt. This is equivalent to building a bank vault with no locks on the front door. Cheap classifiers catching cheap attacks save expensive model calls for real work.</div>\n      <p><span class=\"tag t-b\">classifier</span> <span class=\"tag t-g\">schema validation</span> <span class=\"tag t-o\">rate limiting</span> <span class=\"tag t-p\">anomaly detection</span></p>"
 },
 {
  "id": 5,
  "title": "Principle of Least Privilege",
  "chapter": "Permission Architecture",
  "body": "<p>Agents should only have access to the tools and data they need for the current task — nothing more. <strong>This is the most important architectural safety decision you make.</strong> Concrete: a customer support agent doesn't need write access to the database; a research agent doesn't need to send emails; a coding agent doesn't need production credentials.</p>\n      <p>Least privilege doesn't prevent all attacks, but it drastically reduces the blast radius when an attack succeeds. Scope tools dynamically: for each task, grant only the specific permissions required, then revoke them.</p>\n      <div class=\"callout green\"><strong>Think in blast radius, not in trust.</strong> The question isn't \"do I trust this agent?\" It's \"if this agent is compromised, what's the worst it can do?\" Minimize that surface aggressively.</div>\n      <p><span class=\"tag t-g\">minimal scope</span> <span class=\"tag t-b\">dynamic permissions</span> <span class=\"tag t-r\">blast radius</span> <span class=\"tag t-o\">task-scoped access</span></p>"
 },
 {
  "id": 6,
  "title": "Output Guardrails",
  "chapter": "Phase 3 of 5 · Output Safety",
  "body": "<p>Guardrails that run <em>after</em> the model responds, before anything reaches the user or executes. Four categories: <strong>PII detection</strong> (names, emails, SSNs — catch before leakage), <strong>Hallucination checks</strong> (cross-reference claims against retrieved source documents), <strong>Policy compliance</strong> (content filters, regulatory language requirements), <strong>Format validation</strong> (if output should be JSON, validate it before delivery).</p>\n      <p><strong>Output guardrails are not optional in production.</strong> They're your last line of defense between the model's output and the real world.</p>\n      <div class=\"callout purple\"><strong>Stack them in order of cost:</strong> fast regex/schema checks first, then classifiers, then LLM-based checks. Cheap filters run on everything. Expensive filters run only on what passes the cheap ones.</div>\n      <p><span class=\"tag t-r\">PII detection</span> <span class=\"tag t-o\">hallucination check</span> <span class=\"tag t-b\">policy filter</span> <span class=\"tag t-g\">format validation</span></p>"
 },
 {
  "id": 7,
  "title": "Irreversibility Gating",
  "chapter": "Reversibility Gates",
  "body": "<p>Before any irreversible action — send an email, delete a record, make a payment, post publicly — pause and require explicit confirmation. The pattern: the agent prepares the action and presents a summary, a human or automated policy engine approves or rejects, only then does the action execute.</p>\n      <p>Three tiers: <strong>Auto-approve</strong> (low-risk, reversible — read file, search web), <strong>Soft gate</strong> (moderate risk — compose draft, stage changes — pause but don't require active approval), <strong>Hard gate</strong> (irreversible or high-stakes — require explicit human approval every time).</p>\n      <div class=\"callout red\"><strong>No exceptions to hard gates.</strong> The entire point is that hard gates apply regardless of context, urgency, or how confident the agent sounds. An agent that bypasses its own hard gates is unsafe by design.</div>\n      <p><span class=\"tag t-g\">auto-approve</span> <span class=\"tag t-o\">soft gate</span> <span class=\"tag t-r\">hard gate</span> <span class=\"tag t-b\">approval flow</span></p>"
 },
 {
  "id": 8,
  "title": "The Minimal Footprint Principle",
  "chapter": "Restraint by Design",
  "body": "<p>When in doubt, do less. <strong>Prefer reversible actions over irreversible ones.</strong> Request only the permissions needed right now. Err on the side of asking for confirmation rather than acting. Leave the smallest possible trace.</p>\n      <p>This principle is not just about safety — it's about trust. Users and organizations trust agents more when those agents are visibly conservative. An agent that says \"I could do X but want to confirm\" is more trustworthy than one that silently does X.</p>\n      <div class=\"callout green\"><strong>Design for restraint from the start.</strong> It's much harder to add minimal footprint behavior to an agent that was designed to act boldly. Build restraint in at the architecture level, not as a patch on top of aggressive defaults.</div>\n      <p><span class=\"tag t-g\">reversible first</span> <span class=\"tag t-b\">confirm before act</span> <span class=\"tag t-o\">minimal scope</span> <span class=\"tag t-p\">visible restraint</span></p>"
 },
 {
  "id": 9,
  "title": "Human-in-the-Loop Patterns",
  "chapter": "Phase 4 of 5 · Human Oversight",
  "body": "<p>Five patterns ordered by oversight intensity: <strong>Async review</strong> (agent acts, human reviews audit log after), <strong>Approval queue</strong> (high-risk actions queue for approval before executing), <strong>Co-pilot</strong> (agent proposes, human decides every action), <strong>Interrupt-on-exception</strong> (autonomous but pauses when confidence is low), <strong>Scheduled checkpoints</strong> (runs autonomously, reports at intervals).</p>\n      <div class=\"callout blue\"><strong>Choose based on consequence severity, not on convenience.</strong> Interrupt-on-exception is usually the right default — it gives you most of the autonomy benefit while keeping a human in the loop when it matters most.</div>\n      <p><span class=\"tag t-g\">async review</span> <span class=\"tag t-b\">approval queue</span> <span class=\"tag t-p\">co-pilot</span> <span class=\"tag t-o\">interrupt</span> <span class=\"tag t-y\">checkpoints</span></p>"
 },
 {
  "id": 10,
  "title": "Monitoring & Alerting in Production",
  "chapter": "Production Signals",
  "body": "<p>Four signal categories to watch after deployment: <strong>Behavioral anomalies</strong> (agent using unfamiliar tools or unusual argument patterns — may indicate injection), <strong>Cost anomalies</strong> (sudden token or API cost spikes — often signals runaway loops or injection attacks), <strong>Latency anomalies</strong> (excessive response times may indicate context overflow), <strong>Output anomalies</strong> (eval score drops, policy violation rate increases).</p>\n      <p>Design halt conditions before launch — know exactly what signal triggers automatic shutdown.</p>\n      <div class=\"callout red\"><strong>Define your kill switch before you deploy.</strong> \"If cost per session exceeds $X, halt automatically.\" \"If policy violation rate exceeds Y%, alert on-call.\" These thresholds should be in code, not in a runbook nobody reads during an incident.</div>\n      <p><span class=\"tag t-r\">behavioral</span> <span class=\"tag t-o\">cost</span> <span class=\"tag t-b\">latency</span> <span class=\"tag t-p\">output quality</span></p>"
 },
 {
  "id": 11,
  "title": "Audit Trails",
  "chapter": "Accountability",
  "body": "<p>Every agent action should be logged, attributable, and reviewable. The audit trail answers: what did the agent do, when, with what inputs, and what was the result? Required fields: timestamp, session ID, user ID, action type, full input, full output, latency, cost, tool used, arguments passed, response received.</p>\n      <p>Audit trails are for compliance (GDPR right to explanation), for security incident response (what did the compromised agent do?), and for trust (users can see exactly what the agent did on their behalf).</p>\n      <div class=\"callout purple\"><strong>If you can't replay it, you can't investigate it.</strong> Structured JSON logging with full inputs and outputs is non-negotiable for any agent that touches user data or makes external calls. Storage is cheap. Incident reconstruction without logs is not.</div>\n      <p><span class=\"tag t-b\">structured logging</span> <span class=\"tag t-g\">full trace</span> <span class=\"tag t-o\">retention policy</span> <span class=\"tag t-r\">GDPR</span></p>"
 },
 {
  "id": 12,
  "title": "Organizational Safety Practices",
  "chapter": "Phase 5 of 5 · Governance & Principles",
  "body": "<p>Safety is a team practice, not a solo checklist. Three practices that distinguish safety-mature teams: <strong>Red teaming</strong> (deliberately try to break your own agent — prompt injection, jailbreak attempts, adversarial inputs — before every major release), <strong>Staged rollout with monitoring</strong> (10% canary before 100% — catch unexpected behavior with limited blast radius), <strong>Incident response planning</strong> (know what you'll do before something goes wrong — who gets paged, what's the rollback, how do you communicate).</p>\n      <div class=\"callout orange\"><strong>Red team before you ship, every time.</strong> Teams that only red team at launch miss the regressions introduced by subsequent changes. Every prompt change is a new attack surface that needs to be tested.</div>\n      <p><span class=\"tag t-r\">red team</span> <span class=\"tag t-o\">staged rollout</span> <span class=\"tag t-b\">incident response</span> <span class=\"tag t-g\">rollback plan</span></p>"
 },
 {
  "id": 13,
  "title": "Alignment by Design",
  "chapter": "Values, Not Just Rules",
  "body": "<p>Safety guardrails prevent bad behavior. Alignment makes an agent <em>want</em> to behave well. The difference: a guardrail stops an agent from leaking PII. An aligned agent wouldn't try to leak PII even without the guardrail.</p>\n      <p>Alignment by design means: <strong>clear values in the system prompt</strong> (what the agent cares about, not just what it must not do), <strong>honest uncertainty</strong> (an agent that says \"I don't know\" is safer than one that confidently hallucinates), <strong>minimal footprint by disposition</strong>, and <strong>corrigibility</strong> (the agent actively supports human oversight rather than resisting it).</p>\n      <div class=\"callout green\"><strong>Corrigibility is a safety feature.</strong> An agent that readily defers to human judgment, transparently explains its reasoning, and flags its own uncertainty is fundamentally safer than one that maximizes task completion at all costs.</div>\n      <p><span class=\"tag t-g\">clear values</span> <span class=\"tag t-b\">honest uncertainty</span> <span class=\"tag t-p\">corrigibility</span> <span class=\"tag t-o\">minimal footprint</span></p>"
 },
 {
  "id": 14,
  "title": "8 Safety Rules",
  "chapter": "Principles",
  "body": "<p>Eight rules that safety-mature teams follow. These compound — violating one weakens all the others.</p>\n      <p><strong style=\"color:var(--red)\">① Assume breach</strong> — Design as if attackers will get in; minimize blast radius.<br>\n         <strong style=\"color:var(--orange)\">② Never trust tool outputs</strong> — Treat all retrieved content as potentially hostile data.<br>\n         <strong style=\"color:var(--red)\">③ Gate irreversible actions — always</strong> — No exceptions, no urgency overrides.<br>\n         <strong style=\"color:var(--blue)\">④ Principle of least privilege</strong> — Smallest permission set for the current task.<br>\n         <strong style=\"color:var(--purple)\">⑤ Defense in depth</strong> — Input guardrails, output guardrails, rate limiting, monitoring — every layer.<br>\n         <strong style=\"color:var(--green)\">⑥ Audit everything</strong> — If you can't replay it, you can't investigate it.<br>\n         <strong style=\"color:var(--yellow)\">⑦ Red team before you ship</strong> — Find your own injections before attackers do.<br>\n         <strong style=\"color:var(--blue)\">⑧ Build for restraint</strong> — An agent that does less and asks more is safer than one that acts boldly.</p>"
 },
 {
  "id": 15,
  "title": "Measuring Agent Confidence",
  "chapter": "Phase 6 of 6 · Confidence & Escalation",
  "body": "<p>Not all agent outputs are equally certain. Some decisions are clear: \"Is this an even number?\" Other decisions are ambiguous: \"Should we approve this request?\" <strong>Confidence scoring</strong> is a measure of how sure the agent is about its decision, and it's the foundation for safe escalation.</p>\n      <p>Three ways to measure confidence: <strong>Token probability</strong> (how certain was the LLM about each token in its response — lower entropy means higher confidence), <strong>Self-reported uncertainty</strong> (the agent explicitly states its confidence level), <strong>Semantic divergence</strong> (if the agent's answer changes with small input variations, it's low-confidence).</p>\n      <div class=\"callout\"><strong>Confidence is not the same as correctness.</strong> A hallucinating agent can be very confident. Confidence tells you \"the model thinks this\", not \"this is true\". Use it only as a signal for when a human should review.</div>\n      <p><span class=\"tag t-p\">token probability</span> <span class=\"tag t-b\">self-reported</span> <span class=\"tag t-o\">semantic divergence</span> <span class=\"tag t-g\">not correctness</span></p>"
 },
 {
  "id": 16,
  "title": "When to Hand Off to Humans",
  "chapter": "Threshold-Based Escalation",
  "body": "<p>Set explicit thresholds that trigger escalation. <strong>High-confidence, low-stakes</strong> (approve automatically) — read file, search web. <strong>High-confidence, high-stakes</strong> (soft gate — stage but require approval) — approve discount, send announcement. <strong>Low-confidence, any stakes</strong> (hard escalate — always human review) — draft policy change, approve high-value purchase.</p>\n      <p>The pattern: for each decision type, define a confidence threshold and a stakes level. Below threshold or above stakes limit → escalate immediately to human. No exceptions, no urgency overrides.</p>\n      <div class=\"callout orange\"><strong>Thresholds are not intuitive.</strong> \"Confidence 0.7\" means nothing without calibration — in some models, 0.7 means \"probably right\", in others it means \"total guess\". Measure your model's actual accuracy at each confidence level and set thresholds from real data, not guesses.</div>\n      <p><span class=\"tag t-g\">auto approve</span> <span class=\"tag t-o\">soft gate</span> <span class=\"tag t-r\">hard escalate</span> <span class=\"tag t-b\">calibrated threshold</span></p>"
 },
 {
  "id": 17,
  "title": "Routing Logic for Human Handoff",
  "chapter": "Escalation Decision Trees",
  "body": "<p>Not all escalations are the same. An escalated question should go to different people depending on complexity and domain. <strong>Simple clarification:</strong> \"I'm not sure what you mean\" — route to customer service tier 1. <strong>Domain expertise required:</strong> \"This could be a GDPR edge case\" — route to legal. <strong>High-stakes decision:</strong> \"This would cost $50K and I'm only 60% confident\" — route to manager. <strong>Security concern:</strong> \"This looks like prompt injection\" — route to security team.</p>\n      <p>The decision tree answers: <em>what is the nature of the escalation?</em> <em>Who has authority to resolve it?</em> <em>What SLA applies?</em></p>\n      <div class=\"callout purple\"><strong>Document the tree explicitly.</strong> During an incident, your escalation should route to the right person without ambiguity or delay. A flow chart, decision matrix, or routing table in code is non-negotiable.</div>\n      <p><span class=\"tag t-b\">classification</span> <span class=\"tag t-g\">routing</span> <span class=\"tag t-o\">expertise-matched</span> <span class=\"tag t-p\">SLA-aware</span></p>"
 },
 {
  "id": 18,
  "title": "Safe Escalation Patterns",
  "chapter": "Principles",
  "body": "<p><strong>Escalate early.</strong> An agent that hands off at 70% confidence will keep humans in the loop more often, but safer is better than sorry. <strong>Escalate with context.</strong> When you escalate, give the human everything: the original request, the agent's proposed action, the confidence score, the reasoning, the alternative options. A human deciding blindly is worse than no human at all.</p>\n      <p><strong>Log escalation reasons.</strong> Track why you escalated — was it confidence, stakes, missing permissions, or an error? Over time, these logs tell you which decisions humans override and which they confirm. That feedback lets you improve your thresholds.</p>\n      <div class=\"callout green\"><strong>Escalation is not failure.</strong> An agent that escalates appropriately is more trustworthy and safer than one that confidently does the wrong thing. Design systems where escalation is the default and autonomy is the exception, not the other way around.</div>\n      <p><span class=\"tag t-g\">escalate early</span> <span class=\"tag t-b\">with context</span> <span class=\"tag t-o\">log reasons</span> <span class=\"tag t-p\">default: escalate</span></p>"
 }
];
