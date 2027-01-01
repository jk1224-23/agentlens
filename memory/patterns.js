const patterns = [
 {
  "id": 0,
  "slug": "stateless-agent",
  "name": "Stateful interaction",
  "question": "What happens when an agent forgets?",
  "what": "A language model call does not automatically carry knowledge from a previous request. The application decides what context to supply.",
  "when": "Use authorized, task-relevant context when continuity changes the answer.",
  "watch": "Do not treat a memory store as an unrestricted source of user facts.",
  "nodes": [
   [
    "Earlier turn",
    55,
    108,
    "chat"
   ],
   [
    "Context",
    180,
    108,
    "stack"
   ],
   [
    "Answer",
    305,
    108,
    "bot"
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
    "Record relevant context",
    "A customer says their order is a blue jacket.",
    [
     0
    ]
   ],
   [
    "Supply relevant information",
    "On the next turn, the application includes the authorized order context.",
    [
     1
    ]
   ],
   [
    "Answer consistently",
    "The customer asks about returning it. The agent can refer to the blue jacket, rather than guessing what “it” means.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 6,
  "slug": "retrieve-memory",
  "name": "Vector retrieval",
  "question": "Does the closest match always belong in context?",
  "what": "Retrieval identifies relevant information; permission to use that information is a separate decision.",
  "when": "Use retrieval when the current request needs trusted reference material.",
  "watch": "A high similarity score does not establish authorization or correctness.",
  "nodes": [
   [
    "Query",
    55,
    108,
    "chat"
   ],
   [
    "Filter",
    180,
    108,
    "check"
   ],
   [
    "Context",
    305,
    108,
    "stack"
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
    "Search for policy",
    "A customer asks whether a jacket is returnable.",
    [
     0
    ]
   ],
   [
    "Apply access and validity checks",
    "The retrieval service excludes a restricted document and an expired policy version.",
    [
     1
    ]
   ],
   [
    "Ground the answer",
    "The agent reads the current authorized return policy and cites it.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 1,
  "slug": "memory-rings",
  "name": "Four memory rings",
  "question": "What should an agent remember?",
  "what": "A customer is returning a jacket. Explore four kinds of memory, from the last message to the approved return procedure.",
  "when": "Choose the shortest useful lifetime for each fact. Retrieve stored information only when it belongs in the current task.",
  "watch": "A temporary detail can become a lasting assumption. A past decision may also conflict with the current policy.",
  "exercise": true
 },
 {
  "id": 3,
  "slug": "context-window",
  "name": "Context window",
  "question": "What fits in one conversation?",
  "what": "A return request has a budget of 100 units. Change how much history and reference material the agent receives.",
  "when": "Reserve room for the answer before adding more context. Keep current constraints and the evidence behind important decisions.",
  "watch": "A short summary can drop an important exception. Keep the source available and check that the decisive fact survives compression.",
  "exercise": true
 }
];
