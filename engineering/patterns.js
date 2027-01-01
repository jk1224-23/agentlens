const patterns = [
 {
  "id": 0,
  "slug": "engineering-boundary",
  "name": "Engineering boundary",
  "question": "What makes an agent a product?",
  "what": "A model decides what to request. Engineering joins the model to reliable tools, controls and feedback.",
  "when": "Use this distinction when turning a prototype into a service.",
  "watch": "Do not assume a plausible model response means the operation succeeded.",
  "nodes": [
   [
    "Request",
    55,
    108,
    "chat"
   ],
   [
    "Runtime",
    180,
    108,
    "bolt"
   ],
   [
    "Evidence",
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
    "Receive a task",
    "A customer asks for the status of a delivery.",
    [
     0
    ]
   ],
   [
    "Call a controlled service",
    "The runtime validates the tracking request and executes the permitted lookup.",
    [
     1
    ]
   ],
   [
    "Verify before answering",
    "The service returns a timestamped estimate; the application reports it without inventing a delivery time.",
    [
     2
    ]
   ]
  ]
 }
];
