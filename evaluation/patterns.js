const patterns = [
 {
  "id": 0,
  "slug": "evaluate-quality",
  "name": "Measuring quality",
  "question": "How do you know a change helped?",
  "what": "Compare candidate behavior against an agreed baseline using the same inputs and success criteria.",
  "when": "Use repeatable cases before changing a model, prompt or tool.",
  "watch": "A small test set is not proof that every production case works.",
  "nodes": [
   [
    "Test cases",
    55,
    108,
    "stack"
   ],
   [
    "Run",
    180,
    108,
    "bolt"
   ],
   [
    "Compare",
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
    "Define expected behavior",
    "Prepare five fictional delivery queries, including a missing tracking number.",
    [
     0
    ]
   ],
   [
    "Run both versions",
    "The old and new agents each receive the same five inputs and are scored against the same rubric.",
    [
     1
    ]
   ],
   [
    "Compare the outcomes",
    "The new agent passes four instead of three. Inspect the remaining failure before release.",
    [
     2
    ]
   ]
  ]
 }
];
