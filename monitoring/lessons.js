const guide = {
 "slug": "monitoring",
 "title": "Monitoring & Observability",
 "question": "How do we see what agents do?",
 "number": 6,
 "count": 15,
 "previous": "safety",
 "next": "governance",
 "sectionVisual": true
};
const lessons = [
 {
  "id": 0,
  "title": "The Three Pillars of Observability",
  "chapter": "Why Observability Matters",
  "body": "<p>Traditional monitoring answers \"is it broken?\" Observability answers \"what happened?\" An agent that fails silently is worse than one that fails loudly. You need visibility into three dimensions: <strong>Logs</strong> (what happened, when, with what inputs), <strong>Metrics</strong> (how many, how fast, how much), <strong>Traces</strong> (the full request journey through your system).</p>\n      <p><strong>The critical difference:</strong> Monitoring tells you the agent is down. Observability tells you why—and prevents it from happening again.</p>\n      <div class=\"callout yellow\"><strong>You can't debug what you can't see.</strong> Production agents that lack observability are black boxes. When something goes wrong, you have no evidence. Observability is not optional; it's insurance against failure.</div>\n      <p><span class=\"tag t-y\">logs</span> <span class=\"tag t-o\">metrics</span> <span class=\"tag t-b\">traces</span> <span class=\"tag t-p\">visibility</span></p>"
 },
 {
  "id": 1,
  "title": "Logs That Tell a Story",
  "chapter": "Structured Logging for Agents",
  "body": "<p>Most teams log randomly. Effective logging is structured: every agent action emits a JSON object containing the same fields. Required: <strong>timestamp</strong> (when), <strong>agent_id</strong> (which), <strong>session_id</strong> (context), <strong>step</strong> (which iteration), <strong>action</strong> (tool call or decision), <strong>input</strong> (what we passed), <strong>output</strong> (what we got), <strong>latency</strong> (how long), <strong>cost</strong> (tokens/API calls).</p>\n      <p>Unstructured logs: \"Agent failed.\" Structured logs: you can query, aggregate, alert, and replay any agent session.</p>\n      <div class=\"callout orange\"><strong>Log everything that's irrevocable.</strong> Agent reads a file — maybe log it. Agent deletes a record — absolutely log it. Agent makes an API call — definitely log it with full request/response. If you can't replay it, you can't investigate it.</div>\n      <p><span class=\"tag t-b\">JSON logging</span> <span class=\"tag t-g\">structured fields</span> <span class=\"tag t-o\">immutable trace</span></p>"
 },
 {
  "id": 2,
  "title": "Four Metric Categories",
  "chapter": "Key Metrics to Track",
  "body": "<p><strong>Latency metrics</strong> — response time, time per step, end-to-end duration (alerts on slowdown). <strong>Throughput metrics</strong> — requests per second, tasks completed, parallelism (capacity planning). <strong>Cost metrics</strong> — tokens per request, API call costs, cost per task (prevents runaway bills). <strong>Quality metrics</strong> — success rate, error rate, eval scores, policy violation rate (indicates degradation).</p>\n      <p>Track all four. Teams that only track latency miss cost explosions. Teams that only track success rate miss slow regressions.</p>\n      <div class=\"callout blue\"><strong>Set SLOs before you need them.</strong> \"p99 latency &lt; 2s\" \"error rate &lt; 0.5%\" \"cost per task &lt; $0.10\" — put these in code. Alert when you breach them.</div>\n      <p><span class=\"tag t-y\">latency</span> <span class=\"tag t-o\">throughput</span> <span class=\"tag t-r\">cost</span> <span class=\"tag t-g\">quality</span></p>"
 },
 {
  "id": 3,
  "title": "Building the Right Dashboard",
  "chapter": "Agent-Specific Dashboards",
  "body": "<p>Your dashboard should answer: <strong>Is the agent healthy right now?</strong> Top-level cards: success rate (%), p99 latency (ms), error count, cost per task ($). Second level: breakdown by task type, agent version, error type. Third level: drill-down into individual sessions for debugging.</p>\n      <p>Never ship a dashboard that requires clicking through 5 screens to find the answer. Put the answer on the front screen.</p>\n      <div class=\"callout purple\"><strong>Dashboards are for humans.</strong> They should be glanceable. A healthy agent should look \"green\" at a glance. Anomalies should jump out immediately. If your dashboard requires reading, it's poorly designed.</div>\n      <p><span class=\"tag t-b\">SLO tracking</span> <span class=\"tag t-g\">drill-down</span> <span class=\"tag t-o\">health status</span></p>"
 },
 {
  "id": 4,
  "title": "Preventing Token Blowouts",
  "chapter": "Cost Monitoring",
  "body": "<p>Token costs are the most dangerous metric for agents: small bugs can lead to $1000s in overage within hours. Monitor: tokens per step (should be stable), total tokens per session (alert if &gt; N%), and cost per session ($). Set hard limits: if cost per session &gt; $X, fail fast and alert on-call.</p>\n      <p>A runaway agent that costs $100/session can rack up $50k in a day if it hits production undetected.</p>\n      <div class=\"callout red\"><strong>Cost limits are circuit breakers.</strong> Not soft warnings. Hard stops. If an agent's cost exceeds threshold, kill it immediately. Better to fail a request than lose thousands of dollars.</div>\n      <p><span class=\"tag t-r\">cost limits</span> <span class=\"tag t-o\">token budgets</span> <span class=\"tag t-b\">runaway detection</span></p>"
 },
 {
  "id": 5,
  "title": "Alert on What Matters",
  "chapter": "Real-Time Alerting",
  "body": "<p>Alert fatigue kills observability. Only alert on: (1) <strong>Hard SLO breaches</strong> — p99 latency &gt; 5s, error rate &gt; 2%, (2) <strong>Cost anomalies</strong> — cost per session 10x baseline, (3) <strong>Availability</strong> — no successful requests in 5 minutes, (4) <strong>Behavioral change</strong> — error type distribution shifted. Do not alert on: \"request took 1.5s\" (noise).</p>\n      <div class=\"callout green\"><strong>Every alert should be actionable.</strong> If you receive an alert and don't know what to do, it's a bad alert. Delete it. The goal is on-call people who respond to signals, not humans who silence alerts.</div>\n      <p><span class=\"tag t-r\">SLO alerts</span> <span class=\"tag t-o\">cost alerts</span> <span class=\"tag t-g\">actionable</span></p>"
 },
 {
  "id": 6,
  "title": "Following the Full Journey",
  "chapter": "Tracing Multi-Agent Workflows",
  "body": "<p>A single request to your system may touch 5+ agents, each calling tools, waiting for responses, making decisions. A trace is the full ancestry tree: root request → orchestrator agent → researcher agent → writer agent → reviewer agent → result. Each node is a <strong>span</strong> (unit of work). The trace context (trace ID) ties all spans together.</p>\n      <div class=\"callout blue\"><strong>Trace IDs are your debugging superpower.</strong> When a user says \"something went wrong,\" ask them for the trace ID. You can instantly see every agent decision, tool call, and output that happened. Without traces, debugging is guessing.</div>\n      <p><span class=\"tag t-b\">trace ID</span> <span class=\"tag t-p\">span hierarchy</span> <span class=\"tag t-o\">context propagation</span></p>"
 },
 {
  "id": 7,
  "title": "Replay & Investigate",
  "chapter": "Debugging With Traces",
  "body": "<p>A good tracing system lets you: (1) Reproduce the exact execution (all inputs/outputs), (2) See exactly where latency was spent (which agent was slow?), (3) Identify which tool call failed, (4) Trace costs to specific agents/tools. Without this, you're debugging blind.</p>\n      <p>Trace-based debugging is so powerful that it's worth the infrastructure investment even for small systems.</p>\n      <div class=\"callout orange\"><strong>Ship with tracing from day one.</strong> Adding tracing to a system that wasn't built with it is 10x harder. Build it in from the start.</div>\n      <p><span class=\"tag t-g\">replay</span> <span class=\"tag t-b\">latency attribution</span> <span class=\"tag t-r\">cost attribution</span></p>"
 },
 {
  "id": 8,
  "title": "Parent-Child Relationships",
  "chapter": "Span Hierarchy",
  "body": "<p>Spans form a tree. Root span wraps the entire request. Child spans are agent steps. Grandchild spans are tool calls. This hierarchy lets you ask: \"Why was my orchestrator slow?\" Answer: look at its child spans. \"Why was tool X slow?\" Look at its duration. \"Which tool called the payment API?\" Trace the hierarchy.</p>\n      <div class=\"callout purple\"><strong>Span hierarchy is the narrative of your request.</strong> Read it like a story: orchestrator decided → delegated to researcher → researcher searched web → researcher waited for response → returned to orchestrator. That's the flow.</div>\n      <p><span class=\"tag t-p\">parent-child</span> <span class=\"tag t-b\">hierarchy</span> <span class=\"tag t-o\">causality</span></p>"
 },
 {
  "id": 9,
  "title": "Catching the Unexpected",
  "chapter": "Behavioral Anomaly Detection",
  "body": "<p>Some failures are obvious (error rate spikes). Others are subtle (agent using 2x tokens, taking 5x steps, calling unfamiliar tools). Set baselines: your agent's normal token usage is 200/request. When it hits 400+, that's a signal. Normal step count is 4. When it hits 10, something changed. These anomalies often precede outages.</p>\n      <div class=\"callout orange\"><strong>Anomalies are more useful than thresholds.</strong> \"Alert if latency &gt; 2s\" is fragile. \"Alert if latency is 3 stddevs above rolling mean\" adapts as your system changes. Use statistical anomaly detection.</div>\n      <p><span class=\"tag t-o\">baseline drift</span> <span class=\"tag t-b\">statistical detection</span> <span class=\"tag t-p\">early warning</span></p>"
 },
 {
  "id": 10,
  "title": "Automated Failover",
  "chapter": "Circuit Breakers",
  "body": "<p>A circuit breaker is a pattern: if error rate exceeds X% for Y seconds, automatically stop accepting requests and return a fallback response (cached result, simpler agent, human escalation). Don't wait for a human to notice and manually kill the agent. Let the system self-heal.</p>\n      <p>Three states: <strong>Closed</strong> (healthy, requests flow through), <strong>Open</strong> (too many errors, reject requests), <strong>Half-Open</strong> (recovering, allow probe requests to test health).</p>\n      <div class=\"callout red\"><strong>Circuit breakers save money and user experience.</strong> An agent that fails fast with a fallback is better than one that returns wrong answers. Better still: fail fast and alert, then the human investigates.</div>\n      <p><span class=\"tag t-r\">circuit breaker</span> <span class=\"tag t-o\">auto-failover</span> <span class=\"tag t-g\">self-healing</span></p>"
 },
 {
  "id": 11,
  "title": "Humans in the Loop",
  "chapter": "On-Call & Escalation",
  "body": "<p>Observability is only useful if someone acts on the signals. Define: who gets paged? When? What's the runbook? If your only on-call runbook is \"restart the agent,\" you have a systemic problem. The runbook should be \"check the trace, identify the issue, consider: upgrade model? Add guardrail? Rollback? Escalate?\"</p>\n      <div class=\"callout blue\"><strong>On-call is a practice.</strong> Run game days: simulate production issues and practice response. The team that's practiced with traces will diagnose in minutes. The team that hasn't will panic.</div>\n      <p><span class=\"tag t-b\">on-call rotation</span> <span class=\"tag t-g\">runbook</span> <span class=\"tag t-o\">game day</span></p>"
 },
 {
  "id": 12,
  "title": "From Prototype to Production",
  "chapter": "Observability at Scale",
  "body": "<p>A prototype logs to stdout. Production logs to a centralized system (CloudWatch, Datadog, New Relic). Metrics go to a time-series DB (Prometheus, InfluxDB). Traces go to a specialized backend (Jaeger, Honeycomb). Cost: cheap. Value: priceless when 3am incident hits.</p>\n      <p>The time to set up observability is before you need it.</p>\n      <div class=\"callout green\"><strong>Instrument first, debug second.</strong> Don't wait for production incident to add tracing. Ship with it.</div>\n      <p><span class=\"tag t-b\">centralized logging</span> <span class=\"tag t-g\">time-series metrics</span> <span class=\"tag t-p\">distributed tracing</span></p>"
 },
 {
  "id": 13,
  "title": "Observability for Compliance",
  "chapter": "Compliance & Audit",
  "body": "<p>Observability isn't just for debugging — it's required for compliance. GDPR requires you to explain what happened to a user's data. SOC2 requires audit trails. HIPAA requires immutable logs. These requirements force you to have observability anyway. Make it work for both debugging and compliance.</p>\n      <div class=\"callout purple\"><strong>Observability is your compliance evidence.</strong> When an auditor asks \"did your agent access user data inappropriately?\" You can answer: \"here's the full trace of every access, with timestamp, user ID, approval status.\"</div>\n      <p><span class=\"tag t-r\">audit trail</span> <span class=\"tag t-o\">GDPR</span> <span class=\"tag t-b\">compliance</span></p>"
 },
 {
  "id": 14,
  "title": "10 Rules of Observability",
  "chapter": "15 Observability Principles",
  "body": "<p><strong style=\"color:var(--yellow)\">① Log all side effects</strong> — agent actions that change state must be logged.<br>\n         <strong style=\"color:var(--orange)\">② Trace context everywhere</strong> — propagate trace ID through all requests.<br>\n         <strong style=\"color:var(--red)\">③ Structured, immutable logs</strong> — JSON, write-once, searchable.<br>\n         <strong style=\"color:var(--blue)\">④ Track all four metric types</strong> — latency, throughput, cost, quality.<br>\n         <strong style=\"color:var(--purple)\">⑤ Set SLOs before launch</strong> — know your thresholds in advance.<br>\n         <strong style=\"color:var(--green)\">⑥ Circuit breakers for safety</strong> — auto-failover on degradation.<br>\n         <strong style=\"color:var(--yellow)\">⑦ Alert on anomaly, not threshold</strong> — detect drift, not just absolutes.<br>\n         <strong style=\"color:var(--orange)\">⑧ Use traces for debugging</strong> — never guess, always replay.<br>\n         <strong style=\"color:var(--blue)\">⑨ On-call training required</strong> — observability only works if people use it.<br>\n         <strong style=\"color:var(--green)\">⑩ Ship with observability</strong> — don't retrofit after production breaks.</p>"
 }
];
