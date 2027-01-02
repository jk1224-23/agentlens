const patterns = [
 {
  "id": 0,
  "slug": "safe-action",
  "name": "Safe actions",
  "question": "Why is a bad action different from a bad answer?",
  "what": "Agent systems can act on services outside a chat. Their authorization and approval checks must be independent of the model.",
  "when": "Review consequences before permitting an agent to execute a write.",
  "watch": "A generated request is not proof of permission.",
  "nodes": [
   [
    "Propose",
    55,
    108,
    "doc"
   ],
   [
    "Authorize",
    180,
    108,
    "person"
   ],
   [
    "Outcome",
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
    "Generate a proposal",
    "A customer asks the agent to prepare a refund.",
    [
     0
    ]
   ],
   [
    "Check the exact action",
    "The service validates the order and amount and waits for authorized approval if required.",
    [
     1
    ]
   ],
   [
    "Only then execute",
    "The service submits only a valid approved refund or returns a clear denial; the agent cannot bypass the check.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 5,
  "slug": "least-privilege",
  "name": "Least privilege",
  "question": "Can a correct answer still expose too much data?",
  "what": "An agent should receive only the authorized data it needs for the task.",
  "when": "Use scoped read operations and minimum necessary response fields.",
  "watch": "An apparently correct answer can hide a privacy or authorization failure.",
  "nodes": [
   [
    "Request",
    55,
    108,
    "chat"
   ],
   [
    "Scoped read",
    180,
    108,
    "eye"
   ],
   [
    "Count",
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
    "Ask for the count",
    "A clinic coordinator needs the number of open referrals for their own clinic.",
    [
     0
    ]
   ],
   [
    "Enforce scope",
    "The data service checks the coordinator’s clinic access and filters the query before returning results.",
    [
     1
    ]
   ],
   [
    "Return only what is needed",
    "The service returns a count of one, without record IDs or records from other clinics.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 3,
  "slug": "prompt-injection",
  "name": "Prompt injection",
  "question": "Can a document give an agent orders?",
  "what": "A buyer asks for a summary of a seller’s return policy. One sentence in the document asks the agent to do something else.",
  "when": "Separate the content you need to read from the actions the user authorized. Check every proposed action at the service boundary.",
  "watch": "An instruction hidden in a document can redirect a task. Even a careful summary prompt needs a separate check before any side effect.",
  "exercise": true
 },
 {
  "id": 9,
  "slug": "human-oversight",
  "name": "Human oversight",
  "question": "When should a person step in?",
  "what": "A support agent proposes a $40 refund. Change the review policy to see who makes the decision and when the money could move.",
  "when": "Match review timing to the consequences and reversibility of the action. Use prior approval when an error would be difficult to undo.",
  "watch": "A reviewer might approve an old request after the amount changes. Bind a decision to one order, amount and expiry, then recheck them before execution.",
  "exercise": true
 }
];
