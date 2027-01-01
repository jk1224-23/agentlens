const GUIDE_DETAILS = {
  orchestration: {level:'Beginner', desc:'Ten patterns for coordinating agents, from ReAct loops to hierarchies.'},
  engineering: {level:'Intermediate', desc:'Write system prompts, build tools, and ship agents.'},
  evaluation: {level:'Intermediate', desc:'Measure agent quality, write evals, and catch regressions.'},
  memory: {level:'Advanced', desc:'Manage context windows, retrieval, and persistent memory.'},
  safety: {level:'Advanced', desc:'Model threats, set guardrails, and bring humans into decisions.'},
  monitoring: {level:'Advanced', desc:'Trace agent behavior with logs, metrics, dashboards, and alerts.'},
  governance: {level:'Advanced', desc:'Manage authorization, audit trails, and compliance.'},
  advanced: {level:'Advanced', desc:'Explore chain of thought, multi-step planning, and reflection.'},
  capstone: {level:'Advanced', desc:'Design, deploy, and operate agents at scale.'},
};
const GUIDES = GUIDE_INDEX.map(guide=>({
  ...guide,...GUIDE_DETAILS[guide.slug],href:'./'+guide.slug+'/'
}));
