const guide = {
 "slug": "advanced",
 "title": "Advanced Reasoning",
 "question": "How do agents handle complex reasoning?",
 "number": 8,
 "count": 15,
 "previous": "governance",
 "next": "capstone",
 "sectionVisual": true
};
const lessons = [
 {
  "id": 0,
  "title": "What is Advanced Reasoning?",
  "chapter": "Phase 1 · Foundations",
  "body": "<p>Advanced reasoning enables agents to move beyond pattern matching to genuinely think through problems. This includes decomposing complex tasks, maintaining context across multiple steps, and synthesizing knowledge to solve novel problems.</p>\n                    <div class=\"callout\">Reasoning ≠ retrieval: true reasoning involves problem decomposition and synthesis.</div>"
 },
 {
  "id": 1,
  "title": "Reasoning Frameworks",
  "chapter": "Phase 1 · Foundations",
  "body": "<p>Structured frameworks (chain-of-thought, tree-of-thought, graph-of-thought) provide scaffolding for agentic reasoning. Each framework trades off between expressiveness and computational cost.</p>"
 },
 {
  "id": 2,
  "title": "Agent Architectures for Reasoning",
  "chapter": "Phase 1 · Foundations",
  "body": "<p>Agentic systems that reason require explicit step tracking, intermediate result validation, and branching logic. Architectures range from linear chains to multi-branch exploration graphs.</p>\n                    <div class=\"callout\">Reasoning architectures are fundamentally about managing the search space over possible solutions.</div>"
 },
 {
  "id": 3,
  "title": "Step-by-Step Decomposition",
  "chapter": "Phase 2 · Chain of Thought",
  "body": "<p>Breaking complex problems into sequential steps forces intermediate reasoning. This linear decomposition works well for deterministic tasks where each step builds on prior results.</p>"
 },
 {
  "id": 4,
  "title": "Intermediate Thought Steps",
  "chapter": "Phase 2 · Chain of Thought",
  "body": "<p>Capturing intermediate thoughts improves both accuracy and interpretability. These steps serve as checkpoints where the agent can validate reasoning before proceeding.</p>\n                    <div class=\"callout\">Intermediate steps are debugging artifacts that improve both performance and trust.</div>"
 },
 {
  "id": 5,
  "title": "Verification & Constraints",
  "chapter": "Phase 2 · Chain of Thought",
  "body": "<p>Adding verification steps between reasoning phases catches errors early. Constraint checking ensures the agent stays within domain bounds and logical consistency.</p>"
 },
 {
  "id": 6,
  "title": "Goal Decomposition",
  "chapter": "Phase 3 · Multi-Step Planning",
  "body": "<p>Complex goals must be hierarchically decomposed into subgoals. This enables agents to recognize dependencies, identify parallel paths, and allocate resources strategically.</p>"
 },
 {
  "id": 7,
  "title": "State Space Search",
  "chapter": "Phase 3 · Multi-Step Planning",
  "body": "<p>Agents explore state spaces by generating candidate actions and evaluating their outcomes. Heuristics guide search toward promising regions without exhaustive exploration.</p>\n                    <div class=\"callout\">State space search requires balancing exploration (breadth) with exploitation (depth).</div>"
 },
 {
  "id": 8,
  "title": "Backtracking & Replanning",
  "chapter": "Phase 3 · Multi-Step Planning",
  "body": "<p>When exploration hits dead ends, agents must backtrack to earlier states and try alternative paths. Effective replanning avoids expensive recomputation of known regions.</p>"
 },
 {
  "id": 9,
  "title": "Error Correction",
  "chapter": "Phase 4 · Reflection & Iteration",
  "body": "<p>Agents that detect their own errors can generate corrections without external intervention. This requires explicit error detection mechanisms and correction pathways.</p>"
 },
 {
  "id": 10,
  "title": "Self-Evaluation & Scoring",
  "chapter": "Phase 4 · Reflection & Iteration",
  "body": "<p>Internal evaluation functions assess solution quality before commitment. These may score based on correctness, efficiency, resource usage, or alignment with objectives.</p>\n                    <div class=\"callout\">Self-evaluation enables agents to compare alternatives and recognize when to request human review.</div>"
 },
 {
  "id": 11,
  "title": "Learning from Reasoning",
  "chapter": "Phase 4 · Reflection & Iteration",
  "body": "<p>Agents that explicitly track what reasoning patterns work capture meta-knowledge. Over time, this enables preference learning and reasoning strategy optimization.</p>"
 },
 {
  "id": 12,
  "title": "Scaling Reasoning Workloads",
  "chapter": "Phase 5 · Production Reasoning",
  "body": "<p>Production reasoning requires managing computational budgets. Adaptive algorithms adjust depth and breadth based on available time and resources.</p>"
 },
 {
  "id": 13,
  "title": "Real-time Reasoning Constraints",
  "chapter": "Phase 5 · Production Reasoning",
  "body": "<p>Many applications cannot afford deep reasoning. Agents must gracefully degrade—switching from optimal to satisficing, from planning to reactive behavior—when time expires.</p>\n                    <div class=\"callout\">Anytime algorithms return improving results within any time budget, not just optimal-or-fail.</div>"
 },
 {
  "id": 14,
  "title": "Reasoning Robustness Patterns",
  "chapter": "Phase 5 · Production Reasoning",
  "body": "<p>Production systems must handle reasoning failure modes: incomplete information, contradictory data, and fundamental uncertainty. Robust agents maintain confidence scores and fallback behaviors.</p>"
 }
];
