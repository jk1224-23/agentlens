const patterns = [
 {
  "id": 0,
  "slug": "enforce-governance",
  "name": "Governance",
  "question": "Who gets to decide what the agent can do?",
  "what": "Governance makes responsibilities, policy and enforcement explicit across an agent system.",
  "when": "Use explicit policy when multiple teams or services share agent capabilities.",
  "watch": "A written policy is not enforcement unless the runtime applies it.",
  "nodes": [
   [
    "Policy",
    55,
    108,
    "doc"
   ],
   [
    "Identity",
    180,
    108,
    "person"
   ],
   [
    "Audit",
    305,
    108,
    "check"
   ]
  ],
  "edges": [
   [
    0,
    1
   ],
   [
    1,
    2
   ]
  ],
  "steps": [
   [
    "Define the rule",
    "Only an authorized buyer may approve a purchase above the defined threshold.",
    [
     0
    ]
   ],
   [
    "Enforce the rule",
    "The service checks the buyer identity and the exact proposed purchase against policy.",
    [
     1
    ]
   ],
   [
    "Record the decision",
    "The audit record stores the decision, policy version and action reference without revealing unnecessary data.",
    [
     2
    ]
   ]
  ]
 }
];
