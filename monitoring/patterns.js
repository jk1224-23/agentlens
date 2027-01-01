const patterns = [
 {
  "id": 0,
  "slug": "observe-workflow",
  "name": "Observability",
  "question": "Why is a failed agent hard to debug?",
  "what": "Logs capture events, metrics summarize behavior and traces connect work across components.",
  "when": "Use all three signals to investigate reliability and latency.",
  "watch": "Avoid recording sensitive payloads when identifiers and outcomes are sufficient.",
  "nodes": [
   [
    "Logs",
    55,
    108,
    "doc"
   ],
   [
    "Metrics",
    180,
    108,
    "stack"
   ],
   [
    "Trace",
    305,
    108,
    "split"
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
    "Find the event",
    "A tool call failed with a timeout; its structured log records the safe error code and request ID.",
    [
     0
    ]
   ],
   [
    "Check the trend",
    "A latency metric shows that timeouts increased after a release.",
    [
     1
    ]
   ],
   [
    "Trace the request",
    "The trace connects the failing tool call to the model request and identifies where the delay occurred.",
    [
     2
    ]
   ]
  ]
 }
];
