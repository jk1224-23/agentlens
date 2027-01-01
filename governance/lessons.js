const guide = {
 "slug": "governance",
 "title": "Governance & Compliance",
 "question": "Who authorizes and governs actions?",
 "number": 7,
 "count": 15,
 "previous": "monitoring",
 "next": "advanced",
 "sectionVisual": true
};
const lessons = [
 {
  "id": 0,
  "title": "Control Across Organizations",
  "chapter": "What is AI Governance?",
  "body": "<p>Governance is not a feature. It's a system of policies, roles, and enforcement mechanisms that ensures agents behave as intended, comply with regulations, and remain under human control. Three pillars: <strong>Policy</strong> (what agents can do), <strong>Identity</strong> (who is the agent? who authorized it?), <strong>Accountability</strong> (what actions are logged and auditable?).</p>\n      <p>Without governance, you have chaos. With it, you have predictable, controllable systems.</p>\n      <div class=\"callout\"><strong>Governance scales with risk.</strong> A chatbot needs minimal governance. An agent that can delete production data needs rigorous governance. Design accordingly.</div>\n      <p><span class=\"tag t-y\">policy</span> <span class=\"tag t-g\">identity</span> <span class=\"tag t-b\">accountability</span></p>"
 },
 {
  "id": 1,
  "title": "Know Your Agent",
  "chapter": "Identity & Authentication",
  "body": "<p>Every agent must have an identity: agent_id, version, owner (team), deployment environment. Authentication: can we verify the agent is who it claims? Is it the approved version? Has it been tampered with? Tools: mTLS for agent-to-API communication, cryptographic signatures on agent binaries, hardware security modules for keys in highly sensitive environments.</p>\n      <div class=\"callout purple\"><strong>An unauthenticated agent is an unauthorized agent.</strong> You can't audit, revoke, or investigate an agent you can't identify. Identity is foundational.</div>\n      <p><span class=\"tag t-b\">mTLS</span> <span class=\"tag t-g\">agent ID</span> <span class=\"tag t-o\">version control</span></p>"
 },
 {
  "id": 2,
  "title": "Rules That Enforce Themselves",
  "chapter": "Policy as Code",
  "body": "<p>Write policies as code, not documents. Example: \"Agent X can only read public files, not write, not access PII, not call payment APIs.\" This policy is executed by the runtime, not interpreted by humans. If the agent tries to violate, the runtime blocks it. Policies are versioned, audited, and can be rolled back.</p>\n      <div class=\"callout blue\"><strong>Policy as code is policy that actually works.</strong> A PDF policy is guidance. Code policy is enforcement. Use code.</div>\n      <p><span class=\"tag t-b\">policy enforcement</span> <span class=\"tag t-g\">versioned</span> <span class=\"tag t-p\">audit trail</span></p>"
 },
 {
  "id": 3,
  "title": "Who Can Do What?",
  "chapter": "Authorization Models",
  "body": "<p>Three models: <strong>RBAC</strong> (role-based: agent has role \"data_analyst,\" role has permissions) — simple, scales poorly. <strong>ABAC</strong> (attribute-based: grant access if agent.team == \"analytics\" AND request.dataType == \"public\" AND time.hour &lt; 22) — complex, scales well. <strong>ReBAC</strong> (relationship-based: grant access if user.id in resource.readers) — relationship graph, very flexible.</p>\n      <p>Choose based on your needs. Start with RBAC. Evolve to ABAC if you have many conditions.</p>\n      <div class=\"callout green\"><strong>Default-deny.</strong> Never grant all permissions and revoke exceptions. Always grant only what's needed.</div>\n      <p><span class=\"tag t-b\">RBAC</span> <span class=\"tag t-g\">ABAC</span> <span class=\"tag t-p\">default-deny</span></p>"
 },
 {
  "id": 4,
  "title": "Temporary Permission Grants",
  "chapter": "Delegation & Revocation",
  "body": "<p>Sometimes agents need temporary permissions. Example: \"For this batch job, access the data warehouse. When done, revoke.\" Implement: short-lived tokens (15 min expiry), explicit revocation (not just timeout), audit trail (who delegated? when? why?). Never hand off persistent credentials.</p>\n      <div class=\"callout red\"><strong>Short-lived tokens save you from credential compromise.</strong> If a token is leaked, the damage is bounded by time. Persistent credentials leak and nobody knows until months later.</div>\n      <p><span class=\"tag t-r\">short-lived tokens</span> <span class=\"tag t-o\">revocation</span> <span class=\"tag t-b\">delegation audit</span></p>"
 },
 {
  "id": 5,
  "title": "Answering the Hard Questions",
  "chapter": "Audit & Accountability",
  "body": "<p>Every permission decision must be logged: \"Agent X requested permission to read file Y. Decision: DENIED (policy violation). Timestamp: 2025-04-05T14:32Z.\" If a user asks \"what data did the agent see?\" you answer with logs. If a regulator asks \"was the agent ever given access to PII?\" you answer with logs. Immutable audit trail is non-negotiable.</p>\n      <div class=\"callout orange\"><strong>Logs are your evidence in incident investigations and compliance audits.</strong> Without them, you can't defend yourself.</div>\n      <p><span class=\"tag t-o\">immutable logs</span> <span class=\"tag t-b\">GDPR compliance</span> <span class=\"tag t-g\">evidence</span></p>"
 },
 {
  "id": 6,
  "title": "GDPR, HIPAA, SOC2, and More",
  "chapter": "Regulatory Landscape",
  "body": "<p><strong>GDPR</strong> (EU) — users have right to explanation of decisions, right to deletion, right to data portability. <strong>HIPAA</strong> (healthcare, US) — agents handling patient data must encrypt, audit, isolate. <strong>SOC2</strong> (security/availability/privacy) — required by enterprise customers, demands controls, logging, incident response. <strong>PCI-DSS</strong> (payment data) — if agents touch credit cards, strict isolation and encryption required.</p>\n      <p>Compliance is expensive but choosing non-compliance is more expensive (fines, lawsuits, customer losses).</p>\n      <div class=\"callout blue\"><strong>Start compliance conversations early.</strong> Building it in from the start costs 1/10th what retrofitting costs.</div>\n      <p><span class=\"tag t-b\">GDPR</span> <span class=\"tag t-p\">HIPAA</span> <span class=\"tag t-o\">SOC2</span> <span class=\"tag t-g\">PCI-DSS</span></p>"
 },
 {
  "id": 7,
  "title": "Where Data Lives Matters",
  "chapter": "Data Residency & Sovereignty",
  "body": "<p>Data residency and cross-border transfer rules vary by jurisdiction and data type. GDPR permits transfers outside the EEA under Chapter V conditions. Route agent requests according to applicable residency, transfer and security requirements.</p>\n      <div class=\"callout orange\"><strong>Map your agents to data residency zones before you deploy.</strong> Changing after launch is hard.</div>\n      <p><span class=\"tag t-o\">data residency</span> <span class=\"tag t-r\">sovereignty</span> <span class=\"tag t-b\">compliance</span></p>"
 },
 {
  "id": 8,
  "title": "When Things Go Wrong",
  "chapter": "Incident Response & Disclosure",
  "body": "<p>When an agent causes a breach (exposes PII, makes unauthorized changes, violates policy), you must: (1) Detect it (observability!), (2) Contain it (stop the agent), (3) Investigate (trace logs), (4) Notify stakeholders (data subjects, regulators within timeframe — GDPR: 72 hours), (5) Remediate (fix the bug, prevent recurrence).</p>\n      <div class=\"callout red\"><strong>Have an incident response plan before the incident.</strong> Decide who gets paged, what the steps are, what you'll say to customers. Do this in advance.</div>\n      <p><span class=\"tag t-r\">incident detection</span> <span class=\"tag t-o\">notification</span> <span class=\"tag t-b\">remediation</span></p>"
 },
 {
  "id": 9,
  "title": "High-Risk vs. Low-Risk Agents",
  "chapter": "Risk Classification",
  "body": "<p>Classify agents by what they can damage if compromised: <strong>Low-risk</strong> (reads public data, suggests ideas) → minimal controls. <strong>Medium-risk</strong> (modifies internal data, sends emails) → moderate controls. <strong>High-risk</strong> (deletes records, moves money, exposes PII) → maximum controls. Each tier demands different governance, monitoring, and approval workflows.</p>\n      <div class=\"callout green\"><strong>Governance by risk, not by blanket rules.</strong> Requiring humans to approve every low-risk agent action is waste. Not requiring approval for high-risk actions is negligence. Match controls to risk.</div>\n      <p><span class=\"tag t-g\">risk tiers</span> <span class=\"tag t-b\">proportional controls</span> <span class=\"tag t-o\">blast radius</span></p>"
 },
 {
  "id": 10,
  "title": "Breaking Your Own Agent",
  "chapter": "Red Teaming & Adversarial Testing",
  "body": "<p>Before every major release, deliberately try to break your agent. Prompt injection? Jailbreak? Escalation of privilege? Can you trick it into violating policies? If you find vulnerabilities in red team testing, you fix them before they reach users. If you don't red team, adversaries will find the vulnerabilities for you.</p>\n      <div class=\"callout red\"><strong>Red team early, red team often.</strong> Every change is a new attack surface. Don't wait until launch.</div>\n      <p><span class=\"tag t-r\">adversarial testing</span> <span class=\"tag t-o\">prompt injection</span> <span class=\"tag t-b\">vulnerability discovery</span></p>"
 },
 {
  "id": 11,
  "title": "Staying Compliant Over Time",
  "chapter": "Continuous Compliance Monitoring",
  "body": "<p>Compliance isn't a checkbox you mark once. It's continuous. Regularly audit: are agents still following policy? Are logs still immutable? Is access still least-privilege? Schedule compliance audits (quarterly), run automated checks (continuous), involve external auditors (annual).</p>\n      <div class=\"callout purple\"><strong>Compliance drift is real and dangerous.</strong> Code changes, policies change, people change. Without continuous monitoring, non-compliance creeps in.</div>\n      <p><span class=\"tag t-p\">continuous monitoring</span> <span class=\"tag t-b\">automated checks</span> <span class=\"tag t-o\">audit schedules</span></p>"
 },
 {
  "id": 12,
  "title": "Roles & Responsibilities",
  "chapter": "AI Governance Structure",
  "body": "<p>Define roles: <strong>AI Lead</strong> (owns policy), <strong>Security Lead</strong> (threat modeling, incident response), <strong>Compliance Lead</strong> (regulatory alignment), <strong>Engineering Lead</strong> (implementation). Regular meetings: risk reviews (quarterly), incident postmortems (after every incident), compliance audits (annual). Clear escalation: if policy is ambiguous, who decides?</p>\n      <div class=\"callout blue\"><strong>Governance without clear ownership fails.</strong> Every policy needs an owner responsible for enforcement.</div>\n      <p><span class=\"tag t-b\">governance structure</span> <span class=\"tag t-g\">ownership</span> <span class=\"tag t-o\">escalation</span></p>"
 },
 {
  "id": 13,
  "title": "Culture of Responsibility",
  "chapter": "Training & Awareness",
  "body": "<p>Governance only works if people understand and follow it. Training: all engineers learn about policy, audit, incident response. Quarterly refreshers. Real incident postmortems (sharing what went wrong and how we fixed it) are the most effective training.</p>\n      <div class=\"callout green\"><strong>People are the strongest governance control.</strong> Well-trained teams that care about compliance catch issues before they become incidents.</div>\n      <p><span class=\"tag t-g\">training</span> <span class=\"tag t-b\">awareness</span> <span class=\"tag t-o\">culture</span></p>"
 },
 {
  "id": 14,
  "title": "10 Governance Rules",
  "chapter": "Governance Principles",
  "body": "<p><strong style=\"color:#20c997\">① Identity is foundational</strong> — Know every agent.<br>\n         <strong style=\"color:var(--orange)\">② Policy as code, not documents</strong> — Code enforces, docs don't.<br>\n         <strong style=\"color:var(--red)\">③ Default-deny</strong> — Only grant what's needed.<br>\n         <strong style=\"color:var(--blue)\">④ Governance scales with risk</strong> — High-risk agents need strict control.<br>\n         <strong style=\"color:var(--purple)\">⑤ Audit everything</strong> — Logs are evidence.<br>\n         <strong style=\"color:#20c997\">⑥ Incident response plan in advance</strong> — Decide before it happens.<br>\n         <strong style=\"color:var(--orange)\">⑦ Red team before release</strong> — Find your own vulnerabilities.<br>\n         <strong style=\"color:var(--blue)\">⑧ Compliance is continuous</strong> — Not a one-time checkbox.<br>\n         <strong style=\"color:var(--green)\">⑨ Clear ownership</strong> — Every policy needs an owner.<br>\n         <strong style=\"color:#20c997\">⑩ Culture matters</strong> — Trained teams prevent most incidents.</p>"
 }
];
