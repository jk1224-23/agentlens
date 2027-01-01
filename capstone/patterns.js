const patterns = [
 {
  "id": 0,
  "slug": "production-requirements",
  "name": "Production requirements",
  "question": "What must be defined before the build?",
  "what": "Production reliability begins with explicit latency, cost, authorization and success criteria.",
  "when": "Set measurable requirements before selecting an architecture.",
  "watch": "A demo that works once does not establish production readiness.",
  "nodes": [
   [
    "Requirements",
    55,
    108,
    "doc"
   ],
   [
    "Design",
    180,
    108,
    "idea"
   ],
   [
    "Test",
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
    "Define success",
    "A support agent must answer tracking questions while staying within the authorized read-only scope.",
    [
     0
    ]
   ],
   [
    "Choose boundaries",
    "The design separates the model from the tracking service and enforces tool permissions.",
    [
     1
    ]
   ],
   [
    "Test failure modes",
    "Check expired credentials, missing tracking numbers and unavailable carrier data before rollout.",
    [
     2
    ]
   ]
  ]
 }
];
