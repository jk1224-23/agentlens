const guide = {
 "slug": "orchestration",
 "title": "Orchestration Patterns",
 "question": "How do agents coordinate?",
 "number": 1,
 "count": 22,
 "previous": null,
 "next": "engineering",
 "sectionVisual": false
};
const lessons = [
 {
  "id": 0,
  "title": "An agent thinks, then acts, then observes — in a loop",
  "chapter": "What is an Agent?",
  "body": "<p>A regular AI model takes input and returns output. <strong>An agent goes further</strong> — it can use tools, check results, and keep going until the job is done.</p>\n      <p>The most common pattern is <span class=\"hl\">ReAct</span> (Reason + Act). The agent alternates between <strong>thinking</strong> about what to do next and <strong>acting</strong> by calling a tool.</p>\n      <div class=\"callout green\"><strong>New to agents?</strong> Think of a ReAct agent like a person solving a puzzle: they look at the clues (Observe), think about what to try (Reason), make a move (Act), then look again. They keep going until solved.</div>\n      <p>Each cycle is a <strong>step</strong>. Steps continue until the agent decides it has a final answer or hits a maximum step limit.</p>\n      <p>Tools might include: <span class=\"tag t-b\">web_search</span> <span class=\"tag t-g\">code_interpreter</span> <span class=\"tag t-p\">file_read</span> <span class=\"tag t-o\">api_call</span></p>\n      <div class=\"callout\"><strong>Real example:</strong> \"Find the latest AI safety papers and summarize the top 3.\" The agent searches (Act), reads results (Observe), decides what else to look up (Reason), fetches the papers (Act), then writes the summary. Each turn is one step of the loop.</div>"
 },
 {
  "id": 1,
  "title": "The four parts of every agent",
  "chapter": "Inside the Agent",
  "body": "<p>Every agent, no matter how complex, is built from four components working together:</p>\n      <p><strong style=\"color:var(--blue)\">Model</strong> — The LLM that reasons and decides. It reads the context and decides what action to take next.</p>\n      <p><strong style=\"color:var(--green)\">Memory</strong> — What the agent remembers. This ranges from the short-term conversation window to long-term vector databases.</p>\n      <p><strong style=\"color:var(--orange)\">Tools</strong> — The agent's hands. Functions it can call to interact with the world: search engines, code runners, APIs.</p>\n      <p><strong style=\"color:var(--purple)\">Instructions</strong> — The system prompt. Defines the agent's persona, goals, constraints, and how to use its tools.</p>\n      <div class=\"callout\">The <strong>context window</strong> is the agent's working memory — everything it can \"see\" right now. When it fills up, older information may be forgotten or summarized.</div>"
 },
 {
  "id": 2,
  "title": "How agents use tools",
  "chapter": "Tool Use",
  "body": "<p>When the model decides it needs a tool, it emits a structured <strong>tool call</strong> — a JSON object naming the tool and providing arguments. The runtime intercepts this, executes the function, and returns the result.</p>\n      <p>The result gets added back into the context as a <span class=\"hl\">tool result message</span>, and the model continues reasoning with this new information.</p>\n      <div class=\"callout orange\"><strong>Key insight:</strong> The model never directly executes code or makes API calls. It just <em>describes</em> what it wants to do. The runtime does the actual work and reports back. This separation is what makes agents safe to deploy.</div>\n      <p>This design means you can give an agent access to powerful tools while controlling exactly what each tool can do.</p>"
 },
 {
  "id": 3,
  "title": "Why one agent isn't always enough",
  "chapter": "Multi-Agent Systems",
  "body": "<p>A single agent has hard limits: its context window fills up, it can only do one thing at a time, and mixing too many responsibilities degrades quality.</p>\n      <p><strong>Multi-agent systems</strong> solve this by splitting work across specialized agents that coordinate with each other.</p>\n      <p>The benefits: <strong style=\"color:var(--green)\">parallelism</strong> (multiple agents work at once), <strong style=\"color:var(--blue)\">specialization</strong> (each agent is an expert at one thing), and <strong style=\"color:var(--purple)\">scale</strong> (unlimited context via handoffs).</p>\n      <div class=\"callout purple\">Think of it like a company: there's a project manager who delegates, researchers who find information, writers who create content, and reviewers who check quality. Each person is specialized; together they accomplish more.</div>"
 },
 {
  "id": 4,
  "title": "How agents talk to each other",
  "chapter": "Agent Communication",
  "body": "<p>Agents communicate by passing <strong>messages</strong>. An orchestrating agent calls a sub-agent just like it would call any other tool — by emitting a structured request.</p>\n      <p>The sub-agent receives the request, runs its own reasoning loop, and returns a result. From the orchestrator's perspective, this looks exactly like a tool call result.</p>\n      <p>This <span class=\"hl\">agent-as-tool</span> pattern is powerful: you can nest agents arbitrarily deep, composing complex systems from simple building blocks.</p>\n      <div class=\"callout\">Modern frameworks like Google's <strong>A2A protocol</strong> and Anthropic's <strong>Claude Agent SDK</strong> standardize how agents discover each other and exchange messages, even across different systems.</div>"
 },
 {
  "id": 5,
  "title": "Orchestrator-Worker",
  "chapter": "Delegation",
  "body": "<p>A central <strong>orchestrator agent</strong> plans the work and delegates tasks to specialized <strong>worker agents</strong>. Workers report back; the orchestrator assembles the final result.</p>\n      <p>The orchestrator never does the \"real work\" itself — it focuses on planning, decomposition, and synthesis. Workers focus on execution without worrying about the big picture.</p>\n      <p><strong>Best for:</strong> Research pipelines, content generation, multi-step data tasks where work can be parallelized.</p>\n      <div class=\"callout\"><strong>Real example:</strong> A competitive analysis assistant: orchestrator delegates <em>web research</em> to a search worker, <em>data extraction</em> to a parser worker, and <em>chart generation</em> to a visualization worker — then assembles the final report.</div>\n      <p><span class=\"tag t-b\">planning</span> <span class=\"tag t-g\">delegation</span> <span class=\"tag t-o\">synthesis</span></p>"
 },
 {
  "id": 6,
  "title": "Sequential Pipeline",
  "chapter": "Assembly Line",
  "body": "<p>Agents are chained like an assembly line. Agent A's output becomes Agent B's input, which feeds Agent C, and so on. Each agent transforms the data before passing it forward.</p>\n      <p>There's no central coordinator — each agent just receives input, does its job, and hands off to the next.</p>\n      <p><strong>Best for:</strong> Document processing, content workflows, ETL pipelines where each stage has a clear responsibility.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Blog post pipeline — Agent 1 researches a topic, Agent 2 writes a draft, Agent 3 edits for tone and grammar, Agent 4 generates an SEO title and meta description, Agent 5 formats for CMS.</div>\n      <p><span class=\"tag t-b\">sequential</span> <span class=\"tag t-g\">transformation</span> <span class=\"tag t-p\">modular</span></p>"
 },
 {
  "id": 7,
  "title": "Parallel Fan-out / Fan-in",
  "chapter": "Speed",
  "body": "<p>A dispatcher sends the same task (or parts of it) to multiple agents simultaneously. All agents work at the same time. A <strong>reducer</strong> waits for all results and merges them.</p>\n      <p>Instead of processing 10 documents one by one (slow), fan-out processes all 10 at once — then combines the results.</p>\n      <p><strong>Best for:</strong> Batch processing, competitive analysis across many sources, parallel document ingestion.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Processing 50 customer support tickets simultaneously — dispatcher sends each ticket to a separate classifier agent, all run in parallel, reducer aggregates the category counts into a dashboard update.</div>\n      <p><span class=\"tag t-o\">parallel</span> <span class=\"tag t-g\">speed</span> <span class=\"tag t-b\">aggregation</span></p>"
 },
 {
  "id": 8,
  "title": "Hierarchical Multi-Agent",
  "chapter": "Scale",
  "body": "<p>Like a management tree. A top-level <strong>strategic agent</strong> breaks work into sub-goals and delegates to <strong>mid-level managers</strong>, who in turn spin up <strong>worker agents</strong> for execution.</p>\n      <p>Each tier only knows about its immediate reports and manager. This keeps the context clean and makes very large tasks tractable.</p>\n      <p><strong>Best for:</strong> Enterprise automation, long-running projects, systems with thousands of sub-tasks.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Automated codebase migration — a strategic agent decomposes the project by module, manager agents own each module, worker agents rewrite individual files and run tests. Thousands of files processed in parallel tiers.</div>\n      <p><span class=\"tag t-p\">scale</span> <span class=\"tag t-b\">delegation</span> <span class=\"tag t-g\">isolation</span></p>"
 },
 {
  "id": 9,
  "title": "Plan-and-Execute",
  "chapter": "Strategy First",
  "body": "<p>Two dedicated agents: a <strong style=\"color:var(--yellow)\">Planner</strong> that creates a full task plan upfront, and an <strong style=\"color:var(--orange)\">Executor</strong> that carries out the plan step by step.</p>\n      <p>Unlike ReAct (which interleaves planning and acting), Plan-and-Execute commits to a full plan first. This produces more coherent, consistent multi-step work.</p>\n      <p><strong>Best for:</strong> Complex research tasks, software projects, long documents where consistency across steps matters.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Writing a 20-page technical report — the Planner outlines all sections upfront, the Executor writes each section in order. Because the plan is fixed, section 12 won't contradict section 3.</div>\n      <p><span class=\"tag t-y\">planning</span> <span class=\"tag t-o\">execution</span> <span class=\"tag t-g\">consistency</span></p>"
 },
 {
  "id": 10,
  "title": "Reflection & Self-Critique",
  "chapter": "Quality",
  "body": "<p>The agent (or a separate <strong>critic agent</strong>) reviews its own output and identifies flaws before declaring the task done. The critique feeds back into a revision cycle.</p>\n      <p>This dramatically improves output quality: the generator focuses on creation, the critic focuses on flaws, and the cycle repeats until quality is acceptable.</p>\n      <p><strong>Best for:</strong> Writing, code generation, analysis — any task where quality matters and first drafts are rarely perfect.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Code review assistant — Generator writes a function, Critic checks for edge cases, off-by-one errors, and security issues, Generator revises. Loop repeats until Critic finds no issues.</div>\n      <p><span class=\"tag t-r\">critique</span> <span class=\"tag t-g\">revision</span> <span class=\"tag t-b\">quality</span></p>"
 },
 {
  "id": 11,
  "title": "Multi-Agent Debate",
  "chapter": "Robustness",
  "body": "<p>Multiple agents independently produce answers, then <strong>challenge each other's reasoning</strong> in rounds of debate. A judge (or consensus mechanism) picks the winner or synthesizes the best answer.</p>\n      <p>Debate reduces single-model hallucinations and blind spots — an error that one agent makes is likely to be caught by another.</p>\n      <p><strong>Best for:</strong> High-stakes decisions, factual verification, medical/legal analysis where accuracy is critical.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Medical diagnosis assistant — three specialist agents each independently assess symptoms. Where they agree, confidence is high. Where they disagree, a Judge agent asks each to defend its reasoning and picks the most evidence-backed answer.</div>\n      <p><span class=\"tag t-r\">adversarial</span> <span class=\"tag t-b\">consensus</span> <span class=\"tag t-g\">accuracy</span></p>"
 },
 {
  "id": 12,
  "title": "Blackboard / Shared State",
  "chapter": "Coordination",
  "body": "<p>All agents read from and write to a <strong>shared workspace</strong> (the \"blackboard\"). There's no central orchestrator — agents subscribe to changes and activate when relevant new data appears.</p>\n      <p>Any agent can contribute facts, hypotheses, or partial results. Others build on top. The system converges on a solution organically.</p>\n      <p><strong>Best for:</strong> Complex problem-solving, scientific reasoning, systems where multiple expertise domains need to collaborate without a fixed sequence.</p>\n      <div class=\"callout\"><strong>Real example:</strong> Drug discovery pipeline — a chemistry agent posts a candidate molecule to the blackboard. A toxicity agent reads it, flags a risk, posts a warning. A synthesis agent reads the warning and proposes a safer alternative. No coordinator; each agent reacts to what others post.</div>\n      <p><span class=\"tag t-g\">shared memory</span> <span class=\"tag t-b\">event-driven</span> <span class=\"tag t-p\">emergent</span></p>"
 },
 {
  "id": 13,
  "title": "Human-in-the-Loop (HITL)",
  "chapter": "Safety",
  "body": "<p>The agent pauses at critical decision points and <strong>requests human approval</strong> before continuing. This is essential for irreversible, high-risk, or high-cost actions.</p>\n      <p>HITL doesn't mean humans do the work — they just act as <span class=\"hl\">checkpoints</span> for decisions that shouldn't be fully automated.</p>\n      <p>Common HITL triggers: before sending an email, before executing a financial transaction, before deleting data, or when confidence is below a threshold.</p>\n      <div class=\"callout orange\"><strong>Design tip:</strong> Design your HITL gates carefully. Too many pauses create friction; too few creates risk. Gate only on actions that are irreversible, expensive, or legally significant.</div>\n      <p><span class=\"tag t-r\">approval</span> <span class=\"tag t-y\">oversight</span> <span class=\"tag t-g\">safety</span></p>"
 },
 {
  "id": 14,
  "title": "Bounded Context & Context Management",
  "chapter": "Architecture",
  "body": "<p>Every LLM has a finite <strong>context window</strong>. In long-running agent tasks, you must proactively manage what's in that window — keeping it relevant, trimming the stale, and summarizing where needed.</p>\n      <p>Strategies include <strong>rolling summaries</strong> (compress old turns), <strong>RAG</strong> (retrieve only what's relevant), and <strong>memory tiers</strong> (hot/warm/cold based on access frequency).</p>\n      <div class=\"callout\">A well-designed agent treats its context window like a surgeon's tray — only the tools needed for the current operation are on the tray. Everything else is stored nearby but not occupying space.</div>\n      <p>Context boundaries also define <strong>what one agent knows vs. another</strong>. In multi-agent systems, each agent should only receive the context it needs for its specific role — this is the principle of <span class=\"hl\">least privilege for context</span>.</p>\n      <p><span class=\"tag t-b\">context window</span> <span class=\"tag t-p\">RAG</span> <span class=\"tag t-g\">summarization</span> <span class=\"tag t-o\">memory tiers</span></p>"
 },
 {
  "id": 15,
  "title": "Enterprise Agent Architecture",
  "chapter": "Enterprise",
  "body": "<p>Production agent systems require more than just the agents themselves. They need an entire supporting infrastructure:</p>\n      <p><strong style=\"color:var(--blue)\">Observability</strong> — Every agent action, tool call, and LLM response should be traced. You need to know why an agent did what it did.</p>\n      <p><strong style=\"color:var(--green)\">Guardrails</strong> — Input and output validation, content policies, rate limiting, and cost controls prevent runaway agents.</p>\n      <p><strong style=\"color:var(--orange)\">Auth &amp; Permissions</strong> — Agents must operate under scoped credentials. An agent should never have more access than required for its task.</p>\n      <p><strong style=\"color:var(--purple)\">Evals</strong> — Automated test suites that verify agent behavior doesn't regress as you update models or prompts.</p>\n      <div class=\"callout purple\">The hardest part of enterprise agent deployment isn't the AI — it's the surrounding infrastructure: monitoring, access control, cost management, and failure recovery. Plan for these from day one.</div>\n      <p><span class=\"tag t-b\">observability</span> <span class=\"tag t-g\">guardrails</span> <span class=\"tag t-o\">auth</span> <span class=\"tag t-p\">evals</span></p>"
 },
 {
  "id": 19,
  "title": "Token budgeting: controlling agent cost",
  "chapter": "Control Costs",
  "body": "<p>Every LLM call costs money — typically measured in <strong>tokens per request</strong>. As agents scale from single tasks to thousands of parallel jobs, token costs can explode.</p>\n      <p><strong>Token budgets</strong> are hard caps on how many tokens an agent can spend on a single task. Once the budget is exhausted, the agent must return a result or escalate — no more LLM calls allowed.</p>\n      <div class=\"callout green\"><strong>Real math:</strong> A task that averages 5 LLM calls × 2,000 tokens per call = 10,000 tokens. At $0.003 per 1K tokens, that's $0.03 per task. Scale to 10,000 tasks/day = $300/day. A runaway agent doubling calls by mistake = $600/day. Budget enforcement prevents this.</div>\n      <p>Budgets work at three levels:</p>\n      <p><strong>① Per-call budget:</strong> Each LLM invocation gets a max context size (e.g., \"system prompt + 4K tokens of history max\").</p>\n      <p><strong>② Per-task budget:</strong> A single user request burns through a token quota (e.g., \"max 50K tokens for this research task\").</p>\n      <p><strong>③ Per-agent budget:</strong> Across all concurrent users, an agent has a daily/hourly spend limit.</p>\n      <div class=\"callout\"><strong>Pro tip:</strong> Set budgets defensively. Your agent's happy path might use 100K tokens, but a buggy loop could use 10M. Always have an emergency cutoff well below your cost tolerance.</div>\n      <p><span class=\"tag t-g\">token budget</span> <span class=\"tag t-o\">cost control</span> <span class=\"tag t-b\">runaway prevention</span></p>"
 },
 {
  "id": 20,
  "title": "Caching and result memoization",
  "chapter": "Reuse Computation",
  "body": "<p>Most multi-agent systems perform <strong>redundant work</strong>. If 100 users ask \"What are the top AI papers from 2024?\" — the agent repeats the same search and reasoning 100 times.</p>\n      <p><strong>Caching</strong> stores the result of expensive operations and reuses them. A cache hit costs zero tokens.</p>\n      <div class=\"callout blue\"><strong>Three caching layers:</strong></div>\n      <p><strong>① Tool result cache:</strong> Memoize tool outputs (API calls, web searches, database queries). If the same search is repeated within 1 hour, return the cached result instead of calling the API again. Saves both tokens and latency.</p>\n      <p><strong>② LLM response cache:</strong> Cache completions. If the same prompt (exact or semantically similar) was already processed, reuse the cached response. Anthropic's prompt caching API supports this natively.</p>\n      <p><strong>③ Knowledge graph cache:</strong> In RAG-based systems, cache retrieved documents and embeddings. Avoid re-embedding the same chunks.</p>\n      <div class=\"callout\"><strong>Cache invalidation:</strong> Your biggest challenge. Data changes, and stale caches mislead agents. Strategy: time-based TTL (cache for 1 hour, then refresh) + event-based invalidation (when data is modified, flush related cache entries).</div>\n      <p><span class=\"tag t-b\">caching</span> <span class=\"tag t-g\">memoization</span> <span class=\"tag t-y\">latency reduction</span> <span class=\"tag t-o\">cost savings</span></p>"
 },
 {
  "id": 21,
  "title": "Batch processing and parallelism",
  "chapter": "Amortize Cost",
  "body": "<p>Processing items one-by-one is expensive. Each item requires setup overhead, context building, and model invocation. <strong>Batch processing</strong> groups tasks and processes them together in a single (or fewer) LLM calls.</p>\n      <p><strong>Example:</strong> Classifying 100 support tickets. Sequential: 100 LLM calls, 100× overhead. Batch: Send all 100 tickets in one prompt → 1 LLM call with 100 results. Cost drops 98%.</p>\n      <p><strong>Tradeoff:</strong> Batch processing trades latency for cost. You wait for all items to arrive before processing (slower per-item) but use fewer tokens overall.</p>\n      <div class=\"callout orange\"><strong>Best for:</strong> Asynchronous bulk operations (daily log analysis, weekly report generation, batch classification). Not ideal for real-time interactive agents where latency matters.</div>\n      <p><span class=\"tag t-o\">batch processing</span> <span class=\"tag t-g\">parallel execution</span> <span class=\"tag t-b\">cost amortization</span> <span class=\"tag t-y\">throughput</span></p>"
 },
 {
  "id": 16,
  "title": "How to choose the right pattern",
  "chapter": "Which Pattern?",
  "body": "<p>With 10 patterns to choose from, the hardest question is: <span class=\"hl\">which one fits my problem?</span> Use these three questions to narrow it down quickly.</p>\n      <p><strong style=\"color:var(--blue)\">① Is the task a single loop or many coordinated steps?</strong><br>Single loop with tool use → <span class=\"tag t-b\">ReAct (P01)</span>. Multiple coordinated agents needed → continue.</p>\n      <p><strong style=\"color:var(--green)\">② Does order matter?</strong><br>Strict order, each step depends on previous → <span class=\"tag t-g\">Pipeline (P03)</span> or <span class=\"tag t-y\">Plan-Execute (P06)</span>. Order doesn't matter, work is independent → <span class=\"tag t-o\">Fan-out (P04)</span>.</p>\n      <p><strong style=\"color:var(--purple)\">③ How much oversight do you need?</strong><br>High stakes, irreversible → add <span class=\"tag t-r\">HITL (P10)</span>. Need quality checking → add <span class=\"tag t-r\">Reflection (P07)</span>. Need verified facts → <span class=\"tag t-o\">Debate (P08)</span>.</p>\n      <div class=\"callout purple\"><strong>Rule of thumb:</strong> Start with the simplest pattern that solves the problem. Add complexity only when you hit a real limit — context overflow, quality issues, or speed. Premature orchestration is as bad as premature optimization.</div>\n      <p><span class=\"tag t-b\">decision tree</span> <span class=\"tag t-g\">selection guide</span> <span class=\"tag t-p\">architecture</span></p>"
 },
 {
  "id": 17,
  "title": "Common agent failure modes",
  "chapter": "What Goes Wrong",
  "body": "<p>Most agent failures fall into predictable categories. Knowing them helps you design defenses upfront.</p>\n      <p><strong style=\"color:var(--red)\">Infinite loops</strong> — The agent keeps calling tools without making progress. The LLM is \"stuck\" reasoning in circles. Fix: max step limits, loop detection, progress checks.</p>\n      <p><strong style=\"color:var(--orange)\">Context overflow</strong> — The conversation history fills the context window and earlier instructions are forgotten. Fix: rolling summaries, RAG, clear system prompt at every turn.</p>\n      <p><strong style=\"color:var(--yellow)\">Tool call hallucination</strong> — The agent invents tool arguments or calls tools that don't exist. Fix: strict tool schemas, output validation, error handling that re-prompts the agent.</p>\n      <p><strong style=\"color:var(--purple)\">Cascading errors</strong> — In multi-agent systems, one bad output propagates and poisons every downstream agent. Fix: validation gates between agents, confidence thresholds, explicit error states.</p>\n      <div class=\"callout orange\"><strong>Cost runaway</strong> is often overlooked: an agent in a loop can burn through thousands of LLM calls before you notice. Always set hard token/step budgets and cost alerts in production.</div>\n      <p><span class=\"tag t-r\">loops</span> <span class=\"tag t-o\">overflow</span> <span class=\"tag t-y\">hallucination</span> <span class=\"tag t-p\">cascades</span></p>"
 },
 {
  "id": 18,
  "title": "Observability & tracing",
  "chapter": "Visibility",
  "body": "<p>When an agent does something unexpected, you need to know <strong>exactly what happened</strong> — which LLM call produced which output, which tool was called with what arguments, how long each step took.</p>\n      <p><strong style=\"color:var(--blue)\">Traces</strong> — A tree of every LLM call, tool invocation, and sub-agent call with inputs, outputs, latency, and token counts. Think of it as a flight recorder for your agent.</p>\n      <p><strong style=\"color:var(--green)\">Spans</strong> — Each node in the trace tree. A span has a start time, end time, and metadata. Spans nest: an LLM call span may contain tool call spans inside it.</p>\n      <p><strong style=\"color:var(--orange)\">Evals</strong> — Automated tests that run your agent against a known dataset and score the outputs. Catch regressions before users do.</p>\n      <div class=\"callout\"><strong>Tools to know:</strong> <strong>LangSmith</strong> (LangChain tracing), <strong>Weights &amp; Biases Weave</strong>, <strong>Arize Phoenix</strong>, and Anthropic's own workbench all provide agent tracing. The OpenTelemetry standard is emerging as the common wire format.</div>\n      <p><span class=\"tag t-b\">traces</span> <span class=\"tag t-g\">spans</span> <span class=\"tag t-o\">evals</span> <span class=\"tag t-p\">OpenTelemetry</span></p>"
 }
];
