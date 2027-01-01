const guide = {
 "slug": "capstone",
 "title": "Production Agents",
 "question": "How do we ship and operate agents?",
 "number": 9,
 "count": 15,
 "previous": "advanced",
 "next": null,
 "sectionVisual": true
};
const lessons = [
 {
  "id": 0,
  "title": "System Requirements & Constraints",
  "chapter": "Step 1",
  "body": "<p>Every production agent operates under constraints: latency budgets, cost limits, accuracy targets, and compliance requirements. Clear requirements prevent expensive redesigns post-launch.</p>\n                    <div class=\"callout\">Requirements define what success looks like, not how to achieve it.</div>"
 },
 {
  "id": 1,
  "title": "System Architecture Design",
  "chapter": "Step 2",
  "body": "<p>Production architectures decompose monolithic agents into coordinated services: orchestrators, tool executors, memory systems, and feedback loops. Architecture choices determine scaling behavior.</p>"
 },
 {
  "id": 2,
  "title": "Component & Tool Design",
  "chapter": "Step 3",
  "body": "<p>Each component (memory, reasoning, tooling) must be independently testable and replaceable. Tool APIs should be versioned; components should handle failures gracefully.</p>"
 },
 {
  "id": 3,
  "title": "Building the Agent Loop",
  "chapter": "Step 4",
  "body": "<p>The core loop—perceive, decide, act, reflect—must be solid before adding features. Separate concerns: orchestration logic, tool execution, state management, and error handling.</p>"
 },
 {
  "id": 4,
  "title": "Integration & Testing Strategy",
  "chapter": "Step 5",
  "body": "<p>Test at multiple levels: unit tests for components, integration tests for tool chains, end-to-end tests for full workflows. Use synthetic datasets and replay logs to catch regressions.</p>\n                    <div class=\"callout\">Test environments should replay production scenarios, not synthetic happy paths.</div>"
 },
 {
  "id": 5,
  "title": "Instrumentation & Observability",
  "chapter": "Step 6",
  "body": "<p>Build observability from day one. Instrument agent decisions, tool calls, and outcomes. Structure logging for downstream analysis. This is not optional; it's foundational.</p>"
 },
 {
  "id": 6,
  "title": "Deployment Strategy & Rollout",
  "chapter": "Step 7",
  "body": "<p>Deploy behind feature flags and traffic gradients. Start with shadow traffic (no user impact), then canary (small %), then full rollout. Always have rollback plans.</p>"
 },
 {
  "id": 7,
  "title": "Production Monitoring",
  "chapter": "Step 8",
  "body": "<p>Monitor agent health via SLOs, not gut feeling. Track latency percentiles, error rates by cause, cost per request, and user satisfaction metrics. Alert on deviation.</p>\n                    <div class=\"callout\">You can't manage what you don't measure. SLOs make accountability explicit.</div>"
 },
 {
  "id": 8,
  "title": "Incident Response & Playbooks",
  "chapter": "Step 9",
  "body": "<p>When agents fail, speed matters. Pre-written playbooks for common failure modes (hallucination, tool timeouts, cascading failures) enable rapid response and knowledge retention.</p>"
 },
 {
  "id": 9,
  "title": "Performance Tuning",
  "chapter": "Step 10",
  "body": "<p>Optimize via data, not intuition. Profile agent decisions. Identify expensive reasoning paths, slow tools, and unnecessary steps. Each optimization should be measured.</p>"
 },
 {
  "id": 10,
  "title": "Cost Optimization & Efficiency",
  "chapter": "Step 11",
  "body": "<p>Agents can be cost-prohibitive at scale. Strategies: batch requests, cache decisions, use smaller models for confidence scoring, implement early exits. Cost is a first-class metric.</p>\n                    <div class=\"callout\">A cheaper agent that serves more users often delivers more value than a perfect expensive agent.</div>"
 },
 {
  "id": 11,
  "title": "Scaling & Multi-Tenancy",
  "chapter": "Step 12",
  "body": "<p>Production scale introduces new problems: request queuing, fairness, resource isolation, and quota management. Anticipate growth; don't bolt on scaling later.</p>"
 },
 {
  "id": 12,
  "title": "Feedback Loops & Improvement",
  "chapter": "Step 13",
  "body": "<p>Build systems to capture user feedback, measure agent accuracy offline, and identify failure patterns. Use this data to guide model, tool, and architecture improvements.</p>"
 },
 {
  "id": 13,
  "title": "Best Practices & Documentation",
  "chapter": "Step 14",
  "body": "<p>Codify learned patterns. Document failure modes, solution approaches, and anti-patterns. Create decision trees for common problems. This knowledge is your competitive advantage.</p>\n                    <div class=\"callout\">Institutions learn through structured documentation, not tribal knowledge.</div>"
 },
 {
  "id": 14,
  "title": "Building Your Agent Program",
  "chapter": "Step 15",
  "body": "<p>Mature organizations have agent programs: standards, reference implementations, shared tools, and governance. Start simple; evolve toward this maturity as you learn.</p>"
 }
];
