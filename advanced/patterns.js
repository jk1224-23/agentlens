const patterns = [
 {
  "id": 0,
  "slug": "decompose-reasoning",
  "name": "Problem decomposition",
  "question": "What helps when one query is not enough?",
  "what": "Break a complex task into bounded steps with evidence and verification.",
  "when": "Use decomposition when the task combines several independent questions.",
  "watch": "More reasoning steps do not guarantee a correct result.",
  "nodes": [
   [
    "Plan",
    55,
    108,
    "doc"
   ],
   [
    "Investigate",
    180,
    108,
    "eye"
   ],
   [
    "Verify",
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
    "Identify the subquestions",
    "A buyer needs a supplier that meets both a budget and a delivery deadline.",
    [
     0
    ]
   ],
   [
    "Collect evidence",
    "Check prices and independently verify the delivery estimates.",
    [
     1
    ]
   ],
   [
    "Evaluate the constraints",
    "Compare both suppliers against the requirements; report uncertain or missing evidence instead of guessing.",
    [
     2
    ]
   ]
  ]
 }
];
