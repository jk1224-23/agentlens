const guide = {
 "slug": "memory",
 "title": "Memory & State",
 "question": "What should agents remember?",
 "number": 4,
 "count": 15,
 "previous": "evaluation",
 "next": "safety",
 "sectionVisual": false
};
const lessons = [
 {
  "id": 0,
  "title": "The Stateless Agent",
  "chapter": "Phase 1 of 5 · The Memory Problem",
  "body": "<p>Every LLM call starts fresh. The model has <strong>no persistent memory by default</strong> — you rebuild its entire world from scratch on every invocation. The scaffolding you write around those calls <span class=\"hl\">is</span> the agent's memory.</p>\n      <p>Most early agent bugs are actually memory bugs: wrong context, stale data, missing history. A user explains their preferences in turn 1, and by turn 8 the agent has forgotten them entirely.</p>\n      <div class=\"callout orange\"><strong>The core insight:</strong> The model isn't broken — it just has no continuity. Memory is an engineering problem, not a model capability problem. You design it; you own it.</div>\n      <p><span class=\"tag t-r\">cold start</span> <span class=\"tag t-o\">stale context</span> <span class=\"tag t-g\">persistent memory</span></p>"
 },
 {
  "id": 1,
  "title": "The Four Memory Rings",
  "chapter": "The Architecture",
  "body": "<p>Memory architecture has four concentric rings, each more persistent and more expensive than the one inside it. <strong>In-context</strong> is fastest but ephemeral — gone when the session ends. <strong>Semantic/vector</strong> stores enable fuzzy retrieval from large knowledge bases. <strong>Episodic</strong> captures specific past interactions. <strong>Procedural</strong> is knowledge baked into the system prompt itself — most durable, slowest to update.</p>\n      <div class=\"callout\"><strong>The trade-off:</strong> Moving outward through the rings increases persistence but adds latency, cost, and complexity. Design with the center first; move outward only when you hit a real limit.</div>\n      <p><span class=\"tag t-b\">in-context</span> <span class=\"tag t-g\">semantic</span> <span class=\"tag t-p\">episodic</span> <span class=\"tag t-o\">procedural</span></p>"
 },
 {
  "id": 2,
  "title": "The Memory Mindset",
  "chapter": "Memory by Design",
  "body": "<p>Memory is architecture, not an afterthought. Design your memory stack <strong>before</strong> writing instructions. Ask three questions: <em>What does the agent need to remember within a session? Across sessions? Across users?</em></p>\n      <p>The answers map directly to which rings you need. Most agents only need in-context plus one outer ring. Don't over-engineer: a well-managed context window solves more than most teams expect.</p>\n      <div class=\"callout green\"><strong>Decision rule:</strong> If it fits in the context window and you only need it for this session → in-context. If it needs to survive session boundaries → go one ring out.</div>\n      <p><span class=\"tag t-b\">within session?</span> <span class=\"tag t-p\">across sessions?</span> <span class=\"tag t-o\">across users?</span></p>"
 },
 {
  "id": 3,
  "title": "Managing the Context Window",
  "chapter": "Phase 2 of 5 · In-Context Memory",
  "body": "<p>The context window is your most valuable real estate. Key decisions: how much conversation history to keep, what system prompt content to include, how to structure injected data. <strong>XML beats prose for structured state</strong> — the model reads it more reliably.</p>\n      <p>The window fills fast. If you don't manage it deliberately, the oldest and most important context gets evicted first. Design eviction policies before you hit the limit, not after.</p>\n      <div class=\"callout blue\"><strong>Fill order matters:</strong> System prompt → retrieved docs → recent history → current turn. Structure it this way so high-priority context survives window compression. Never let history push the system prompt out.</div>\n      <p><span class=\"tag t-b\">system prompt</span> <span class=\"tag t-p\">history</span> <span class=\"tag t-o\">retrieved docs</span> <span class=\"tag t-g\">current turn</span></p>"
 },
 {
  "id": 4,
  "title": "Conversation History Strategies",
  "chapter": "History Strategies",
  "body": "<p>Four strategies for multi-turn history: <strong>Full</strong> (keep everything — simple, hits the limit fast), <strong>Windowed</strong> (keep last N turns — predictable, loses early context), <strong>Summarized</strong> (compress old turns into a rolling summary — requires an extra LLM call but preserves key facts), <strong>Semantic</strong> (retrieve only the most relevant past turns — complex but powerful).</p>\n      <div class=\"callout orange\"><strong>Rule of thumb:</strong> Start with windowed. Graduate to summarized when users complain the agent \"forgot\" something important. Add semantic retrieval only for very long sessions or large-scale deployments.</div>\n      <p><span class=\"tag t-g\">full</span> <span class=\"tag t-b\">windowed</span> <span class=\"tag t-p\">summarized</span> <span class=\"tag t-o\">semantic</span></p>"
 },
 {
  "id": 5,
  "title": "Structured State in Context",
  "chapter": "State as Document",
  "body": "<p>For agents that maintain complex state — task lists, user preferences, workflow progress — <strong>embed structured data directly in context using XML or JSON</strong>. The model reads it faithfully and updates it predictably.</p>\n      <p>Treat in-context structured state like a document the model is editing collaboratively with you. Define a schema, inject it on every turn, parse it back out. Pitfall: state that grows unbounded eventually overflows. Design eviction policies from the start.</p>\n      <div class=\"callout\"><strong>Pattern:</strong> <code style=\"font-family:monospace;font-size:.85em\">&lt;state&gt;</code> block in system prompt → model reads + updates → you parse response → persist externally → re-inject next turn.</div>\n      <p><span class=\"tag t-b\">inject</span> <span class=\"tag t-g\">read</span> <span class=\"tag t-o\">update</span> <span class=\"tag t-p\">parse</span> <span class=\"tag t-b\">persist</span></p>"
 },
 {
  "id": 6,
  "title": "Vector Stores & Retrieval",
  "chapter": "Phase 3 of 5 · External Memory",
  "body": "<p>When your agent needs to know things that don't fit in the context window — internal docs, past conversations, knowledge bases — add a vector store. The pattern: embed the user's message, <strong>retrieve the top-K most semantically similar chunks</strong>, inject them into context.</p>\n      <p>Three quality levers: embedding model choice, chunk size, and how many chunks to retrieve. Common mistake: chunking too coarsely (whole documents) or too finely (individual sentences). <strong>200-400 token chunks with overlap usually wins.</strong></p>\n      <div class=\"callout green\"><strong>Don't add a vector store prematurely.</strong> Exhaust what you can do with a well-managed context window first. A vector store adds operational complexity — only add it when you've genuinely hit the limit.</div>\n      <p><span class=\"tag t-b\">embed</span> <span class=\"tag t-g\">similarity search</span> <span class=\"tag t-o\">top-K chunks</span> <span class=\"tag t-p\">inject</span></p>"
 },
 {
  "id": 7,
  "title": "Writing Good Retrievals",
  "chapter": "Retrieval Quality",
  "body": "<p>Retrieval quality determines answer quality. Three techniques that compound: <strong>Query rewriting</strong> (reformulate the user's question for retrieval before embedding), <strong>HyDE</strong> (generate a hypothetical ideal answer, embed that to retrieve), <strong>Reranking</strong> (after top-K, use a cross-encoder to reorder by relevance).</p>\n      <p>Each step costs a bit more latency. Each one meaningfully improves precision. Stack them incrementally — start with rewriting, add reranking when precision matters most.</p>\n      <div class=\"callout purple\"><strong>HyDE insight:</strong> The embedding of \"what a good answer looks like\" is often closer to the right documents than the embedding of the raw question. Especially effective for technical queries.</div>\n      <p><span class=\"tag t-b\">raw query</span> <span class=\"tag t-o\">rewritten</span> <span class=\"tag t-g\">HyDE</span> <span class=\"tag t-p\">reranked</span></p>"
 },
 {
  "id": 8,
  "title": "Episodic Memory",
  "chapter": "Interaction Memory",
  "body": "<p>Episodic memory stores specific past interactions and retrieves them when relevant. \"User said they prefer concise responses.\" \"This customer's previous complaint was about billing.\" Retrieved and injected into the next session's context.</p>\n      <p><strong>Implementation:</strong> at session end, extract key facts with an LLM → embed and store → at next session start, retrieve top relevant facts → inject. TTL everything — a memory from 6 months ago may no longer reflect reality.</p>\n      <div class=\"callout red\"><strong>Give users control.</strong> Users should be able to view, edit, and delete their episodic memories. An agent that \"remembers\" wrong things is worse than one that forgets. Memory is a trust feature.</div>\n      <p><span class=\"tag t-g\">extract facts</span> <span class=\"tag t-b\">embed + store</span> <span class=\"tag t-p\">retrieve</span> <span class=\"tag t-o\">inject</span></p>"
 },
 {
  "id": 9,
  "title": "Procedural Memory",
  "chapter": "Phase 4 of 5 · Procedural & Shared",
  "body": "<p>Procedural memory is knowledge encoded in the system prompt itself. When the agent repeatedly makes the same mistake, the fix isn't episodic — it's procedural: <strong>update the system prompt to embed the corrected behavior permanently</strong>.</p>\n      <p>This is the most durable form of memory and the cheapest to retrieve (zero cost — it's already in context). Pattern: monitor evals for systematic failure modes → diagnose root cause → encode the fix as a rule → re-run evals. Agent learning without fine-tuning.</p>\n      <div class=\"callout orange\"><strong>Procedural beats episodic for systematic behaviors.</strong> If an agent always makes the same mistake, fix it in the prompt. Episodic memory can't override a consistent failure mode — procedural memory can.</div>\n      <p><span class=\"tag t-r\">failure trace</span> <span class=\"tag t-o\">diagnose</span> <span class=\"tag t-b\">encode rule</span> <span class=\"tag t-g\">eval improvement</span></p>"
 },
 {
  "id": 10,
  "title": "Shared Memory in Multi-Agent Systems",
  "chapter": "Multi-Agent Memory",
  "body": "<p>When multiple agents collaborate, they need shared state. Two patterns: <strong>Blackboard</strong> (shared read-write store all agents can access — simple, requires locking) and <strong>Message passing</strong> (agents communicate via structured messages — more complex, naturally ordered).</p>\n      <p>Key risks: race conditions (two agents write conflicting state simultaneously), staleness (agent reads superseded state), visibility (agents don't know what others have done). Treat shared memory like a database: define schemas, use locking, log all writes.</p>\n      <div class=\"callout purple\"><strong>Design rule:</strong> If agents run in parallel, use optimistic locking — read the current version, apply your write only if version hasn't changed since your read. Prevents silent state corruption.</div>\n      <p><span class=\"tag t-b\">blackboard</span> <span class=\"tag t-p\">message passing</span> <span class=\"tag t-r\">race condition</span> <span class=\"tag t-o\">locking</span></p>"
 },
 {
  "id": 11,
  "title": "Memory Conflicts & Staleness",
  "chapter": "Stale Memory",
  "body": "<p>Memories go stale. A user's preferences change. A document gets updated. An episodic memory from three months ago contradicts the current system state. <strong>Stale memories cause confident incorrect behavior</strong> — often worse than no memory at all.</p>\n      <p>Strategies: <strong>TTL-based expiry</strong>, <strong>version-based invalidation</strong> (memories linked to document versions), <strong>confidence decay</strong> (memories become less trusted over time), <strong>user-facing controls</strong> (let users view and delete).</p>\n      <div class=\"callout red\"><strong>TTL everything.</strong> Set conservative TTLs by default — 30 days for preferences, 7 days for task state. Let users opt into longer retention. Expired memories that get re-confirmed are fine. Stale memories that go unquestioned cause real failures.</div>\n      <p><span class=\"tag t-r\">stale</span> <span class=\"tag t-o\">TTL expiry</span> <span class=\"tag t-b\">version invalidation</span> <span class=\"tag t-g\">user controls</span></p>"
 },
 {
  "id": 12,
  "title": "The Memory Stack in Practice",
  "chapter": "Phase 5 of 5 · Memory Engineering",
  "body": "<p>Decision guide — which ring to use for which problem: <strong>In-context</strong> for current session, structured state, recent history. <strong>Vector store</strong> for large knowledge bases, past conversations needing semantic search. <strong>Episodic</strong> for user preferences, project context, customer history. <strong>Procedural</strong> for systematic agent behaviors and learned rules.</p>\n      <p>Start at the center, move outward only when you hit a real limit. The most common over-engineering mistake: jumping to vector stores before exhausting what a well-managed context window can do.</p>\n      <div class=\"callout\"><strong>Anti-pattern:</strong> Adding a vector store \"just in case.\" Operational complexity is real — indexing pipelines, embedding costs, retrieval latency, stale index management. Add it when you've actually hit the limit, not as a precaution.</div>"
 },
 {
  "id": 13,
  "title": "Privacy & Memory",
  "chapter": "Privacy by Design",
  "body": "<p>Memory creates privacy obligations. You're storing user behavior, preferences, and content — often across sessions. <strong>GDPR and similar regulations give users rights to access, correct, and delete their data.</strong> Design for deletion from day one.</p>\n      <p>Never store sensitive information (health data, financial data, passwords) in agent memory without explicit consent. Separate memories by user ID. Keep audit logs of what was stored and when. Make per-user purge a first-class operation, not a hotfix.</p>\n      <div class=\"callout red\"><strong>Memory is a trust feature.</strong> Users who know exactly what the agent remembers — and can delete it — trust the agent more, not less. Transparency about memory is a feature. Opacity about memory is a liability.</div>\n      <p><span class=\"tag t-r\">GDPR</span> <span class=\"tag t-b\">per-user isolation</span> <span class=\"tag t-g\">right to delete</span> <span class=\"tag t-o\">audit log</span></p>"
 },
 {
  "id": 14,
  "title": "8 Memory Rules",
  "chapter": "Principles",
  "body": "<p>Eight rules that memory-mature teams follow. Violate them and you'll rediscover why they exist.</p>\n      <p><strong style=\"color:var(--orange)\">① Start in-context</strong> — Don't add a vector store until you've hit the window limit.<br>\n         <strong style=\"color:var(--blue)\">② Design eviction policies first</strong> — Unbounded memory always overflows.<br>\n         <strong style=\"color:var(--red)\">③ TTL everything</strong> — Stale memories are worse than no memories.<br>\n         <strong style=\"color:var(--green)\">④ Give users control</strong> — View and delete is a trust feature.<br>\n         <strong style=\"color:var(--purple)\">⑤ Separate by user</strong> — Never let one user's memory leak to another's context.<br>\n         <strong style=\"color:var(--orange)\">⑥ Procedural beats episodic</strong> — Systematic failures go in the prompt, not a memory store.<br>\n         <strong style=\"color:var(--yellow)\">⑦ Log every write</strong> — You need an audit trail when memory misbehaves.<br>\n         <strong style=\"color:var(--blue)\">⑧ Test memory paths</strong> — Write evals that specifically test retrieval and injection.</p>"
 }
];
