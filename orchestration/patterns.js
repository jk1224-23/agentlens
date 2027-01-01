const patterns = [
 {
  "id": 0,
  "slug": "react-loop",
  "name": "ReAct loop",
  "question": "When should an agent stop searching?",
  "what": "One agent checks what it knows, chooses an action and observes the result. It repeats only if something is missing.",
  "when": "Use it when the next move depends on what a tool returns, such as tracking a delivery.",
  "watch": "Set a step limit. If tracking is unavailable, say what is missing instead of inventing an arrival time.",
  "nodes": [
   [
    "Observe",
    180,
    44,
    "eye"
   ],
   [
    "Reason",
    294,
    179,
    "idea"
   ],
   [
    "Act",
    66,
    179,
    "bolt"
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
   ],
   [
    2,
    0
   ]
  ],
  "steps": [
   [
    "Read the request",
    "A customer asks if a parcel will arrive today. The agent has an order number but no delivery estimate.",
    [
     0
    ]
   ],
   [
    "Identify the gap",
    "The agent needs a current carrier estimate. The order date alone cannot answer the question.",
    [
     1
    ]
   ],
   [
    "Call a tool",
    "The tracking tool looks up the parcel using its order number.",
    [
     2
    ]
   ],
   [
    "Check the result",
    "The carrier estimates delivery by 6 pm today. The agent reports that estimate and stops.",
    [
     0
    ]
   ]
  ]
 },
 {
  "id": 5,
  "slug": "orchestrator-worker",
  "name": "Orchestrator–worker",
  "question": "Who divides the work?",
  "what": "One coordinator assigns separate tasks to specialists, checks their findings and combines them into one answer.",
  "when": "Use it when a request needs different kinds of expertise and someone must reconcile the results.",
  "watch": "The coordinator can miss conflicting evidence. Require a source for each finding and flag missing results.",
  "nodes": [
   [
    "Coordinator",
    180,
    43,
    "bot"
   ],
   [
    "Price",
    54,
    172,
    "tag"
   ],
   [
    "Delivery",
    180,
    172,
    "truck"
   ],
   [
    "Quality",
    306,
    172,
    "star"
   ]
  ],
  "edges": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    0,
    3
   ]
  ],
  "steps": [
   [
    "Split the request",
    "A buyer needs 100 parts by Friday. The coordinator asks three specialists to compare two suppliers.",
    [
     0
    ]
   ],
   [
    "Check in parallel",
    "The price agent finds A costs $800 and B costs $900. The delivery agent finds A arrives next Monday and B this Thursday. Both pass the quality check.",
    [
     1,
     2,
     3
    ]
   ],
   [
    "Reconcile the findings",
    "The coordinator notices a trade-off. A saves $100, but it arrives after the Friday deadline.",
    [
     0
    ]
   ],
   [
    "Return one recommendation",
    "Recommend B at $900 because it meets the deadline and quality requirement. The buyer still decides whether to order.",
    [
     0
    ]
   ]
  ]
 },
 {
  "id": 6,
  "slug": "pipeline",
  "name": "Sequential pipeline",
  "question": "What has to happen first?",
  "what": "Each stage uses the previous stage’s output. Changing the order changes what the next agent has to work with.",
  "when": "Use it when the work has a fixed sequence, such as extracting, checking and recording an invoice.",
  "watch": "An early error can spread through the chain. Validate each handoff and stop when an input is missing.",
  "nodes": [
   [
    "Extract",
    54,
    108,
    "doc"
   ],
   [
    "Check",
    180,
    108,
    "check"
   ],
   [
    "Record",
    306,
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
    "Extract the fields",
    "A reader extracts a quantity of 12 and a unit price of $20 from an invoice.",
    [
     0
    ]
   ],
   [
    "Check the total",
    "A validator multiplies 12 by $20 and compares the result with the stated $240 total.",
    [
     1
    ]
   ],
   [
    "Record the result",
    "The final stage records the checked invoice as ready for review. It does not issue a payment.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 7,
  "slug": "parallel",
  "name": "Parallel fan-out / fan-in",
  "question": "Which tasks can run together?",
  "what": "Send independent work to several agents at once. A final step collects their outputs into a single result.",
  "when": "Use it for the same operation on several independent inputs, such as counting support tickets by region.",
  "watch": "Check for missing or duplicated results. A partial total can look convincing when a worker fails.",
  "nodes": [
   [
    "Split",
    180,
    34,
    "split"
   ],
   [
    "East",
    47,
    114,
    "stack"
   ],
   [
    "West",
    180,
    114,
    "stack"
   ],
   [
    "South",
    313,
    114,
    "stack"
   ],
   [
    "Combine",
    180,
    202,
    "merge"
   ]
  ],
  "edges": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    0,
    3
   ],
   [
    1,
    4
   ],
   [
    2,
    4
   ],
   [
    3,
    4
   ]
  ],
  "steps": [
   [
    "Split by region",
    "A manager requests the number of open tickets in three non-overlapping regions.",
    [
     0
    ]
   ],
   [
    "Run the counts",
    "East returns 14, West returns 9 and South returns 7. None needs to wait for the others.",
    [
     1,
     2,
     3
    ]
   ],
   [
    "Combine once",
    "The collector verifies that all three regions reported exactly once and returns 30 open tickets.",
    [
     4
    ]
   ]
  ]
 },
 {
  "id": 8,
  "slug": "hierarchy",
  "name": "Hierarchical teams",
  "question": "Who manages the specialists?",
  "what": "A lead delegates to team leads. Each team lead coordinates its own workers and returns a smaller summary.",
  "when": "Use it when teams own distinct areas and each area has several subtasks.",
  "watch": "Every extra level can lose detail. Make it possible to trace a summary back to the underlying evidence.",
  "nodes": [
   [
    "Lead",
    180,
    32,
    "bot"
   ],
   [
    "Product",
    97,
    115,
    "group"
   ],
   [
    "Operations",
    263,
    115,
    "group"
   ],
   [
    "Design",
    46,
    201,
    "idea"
   ],
   [
    "Test",
    134,
    201,
    "check"
   ],
   [
    "Stock",
    226,
    201,
    "stack"
   ],
   [
    "Ship",
    314,
    201,
    "truck"
   ]
  ],
  "edges": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    1,
    3
   ],
   [
    1,
    4
   ],
   [
    2,
    5
   ],
   [
    2,
    6
   ]
  ],
  "steps": [
   [
    "Assign two teams",
    "A launch lead asks Product and Operations whether a new device can ship this week.",
    [
     0
    ]
   ],
   [
    "Break down the checks",
    "Product checks design and testing. Operations checks inventory and shipping capacity.",
    [
     1,
     2
    ]
   ],
   [
    "Report exceptions",
    "The device passes its tests, but the shipping team reports a missing carrier booking.",
    [
     3,
     4,
     5,
     6
    ]
   ],
   [
    "Make the call",
    "The lead reports that launch depends on confirming the carrier. It links to the shipping team’s evidence.",
    [
     0
    ]
   ]
  ]
 },
 {
  "id": 9,
  "slug": "plan-execute",
  "name": "Plan and execute",
  "question": "Can we agree on the steps upfront?",
  "what": "A planner writes a sequence of tasks. An executor carries them out and reports where the plan needs to change.",
  "when": "Use it when the outcome and constraints are known in advance, such as preparing a monthly report.",
  "watch": "A fixed plan can go stale. Mark which failures require a pause and a revised plan.",
  "nodes": [
   [
    "Plan",
    56,
    108,
    "doc"
   ],
   [
    "Execute",
    180,
    108,
    "bolt"
   ],
   [
    "Verify",
    304,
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
    "Write a plan",
    "The planner lists the steps for a monthly report. Collect totals, compare with last month and draft a summary.",
    [
     0
    ]
   ],
   [
    "Run the plan",
    "The executor retrieves the two periods and calculates the change from 100 orders to 112.",
    [
     1
    ]
   ],
   [
    "Verify the draft",
    "The verifier checks the periods and the 12% increase. If either period is incomplete, it requests a revised plan.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 10,
  "slug": "reflection",
  "name": "Reflection and revision",
  "question": "What did the first draft miss?",
  "what": "A reviewer checks a draft against explicit criteria. The writer uses the feedback to revise it.",
  "when": "Use it when a clear checklist can improve a draft or catch omissions.",
  "watch": "A second pass can repeat the first mistake. Use independent evidence and cap revision rounds.",
  "nodes": [
   [
    "Draft",
    61,
    104,
    "doc"
   ],
   [
    "Critique",
    180,
    104,
    "eye"
   ],
   [
    "Revise",
    299,
    104,
    "edit"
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
   ],
   [
    2,
    0,
    "curve"
   ]
  ],
  "steps": [
   [
    "Write a draft",
    "A summary says orders increased by 12% but gives no comparison period.",
    [
     0
    ]
   ],
   [
    "Name the omission",
    "A reviewer checks the reporting checklist and asks which two months were compared.",
    [
     1
    ]
   ],
   [
    "Revise and check",
    "The writer adds the two months and the underlying totals. The reviewer confirms the missing context is present.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 11,
  "slug": "debate",
  "name": "Multi-agent debate",
  "question": "What if the evidence points two ways?",
  "what": "Agents independently evaluate competing proposals, challenge assumptions and send the evidence to a judge.",
  "when": "Use it when options involve trade-offs that a single perspective might overlook.",
  "watch": "Agreement is not proof. Check original evidence and allow the judge to return an unresolved decision.",
  "nodes": [
   [
    "Option A",
    68,
    56,
    "doc"
   ],
   [
    "Option B",
    292,
    56,
    "doc"
   ],
   [
    "Judge",
    180,
    176,
    "check"
   ]
  ],
  "edges": [
   [
    0,
    1,
    "both"
   ],
   [
    0,
    2
   ],
   [
    1,
    2
   ]
  ],
  "steps": [
   [
    "Form separate views",
    "One analyst recommends the $800 supplier. Another recommends the $900 supplier for its earlier arrival.",
    [
     0,
     1
    ]
   ],
   [
    "Challenge assumptions",
    "They check whether Friday is a firm deadline and whether the shipping quotes are current.",
    [
     0,
     1
    ]
   ],
   [
    "Weigh the evidence",
    "The judge confirms the deadline is firm. Only B can arrive in time, so the recommendation includes B and the $100 premium.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 12,
  "slug": "shared-state",
  "name": "Blackboard / shared state",
  "question": "How can agents coordinate without a lead?",
  "what": "Agents share a workspace. A new fact on the board can trigger another specialist to contribute the next piece.",
  "when": "Use it when the order of contributions depends on discoveries along the way.",
  "watch": "Record who wrote each fact and when. Resolve conflicting updates before anyone relies on a stale conclusion.",
  "nodes": [
   [
    "Shared board",
    180,
    48,
    "stack"
   ],
   [
    "Support",
    52,
    172,
    "chat"
   ],
   [
    "Logistics",
    180,
    172,
    "truck"
   ],
   [
    "Updates",
    308,
    172,
    "edit"
   ]
  ],
  "edges": [
   [
    0,
    1,
    "both"
   ],
   [
    0,
    2,
    "both"
   ],
   [
    0,
    3,
    "both"
   ]
  ],
  "steps": [
   [
    "Post a fact",
    "Support adds a delayed parcel to a shared board with the order number.",
    [
     1,
     0
    ]
   ],
   [
    "Add new evidence",
    "Logistics sees the new entry and adds a confirmed replacement delivery date.",
    [
     2,
     0
    ]
   ],
   [
    "Use the new state",
    "The updates agent sees the confirmed date and drafts a customer message for review.",
    [
     3,
     0
    ]
   ]
  ]
 },
 {
  "id": 13,
  "slug": "human-review",
  "name": "Human in the loop",
  "question": "Who can authorize the action?",
  "what": "The agent prepares a proposed action. It waits for a person to review the exact details before execution.",
  "when": "Use it when a consequential action needs approval, such as placing a purchase order.",
  "watch": "Bind approval to the specific order and recheck permissions before acting. A changed order needs a fresh review.",
  "nodes": [
   [
    "Propose",
    55,
    108,
    "doc"
   ],
   [
    "Review",
    180,
    108,
    "person"
   ],
   [
    "Execute",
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
    "Prepare the order",
    "The agent drafts an order for 100 parts from supplier B at $900. No order has been placed.",
    [
     0
    ]
   ],
   [
    "Wait for the buyer",
    "The buyer reviews the supplier, quantity, amount and delivery date. A rejection stops the order.",
    [
     1
    ]
   ],
   [
    "Recheck before acting",
    "After approval, the service verifies the unchanged order and current permissions. Only then can it submit the order.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": 2,
  "slug": "tool-use",
  "name": "Tool use",
  "question": "Who actually calls the tool?",
  "what": "A customer asks when a package will arrive. Follow the request through the runtime and see where it can stop.",
  "when": "Use a tool for facts that can change, such as a delivery estimate. Check the caller and the order before reading the record.",
  "watch": "A well-formed request can still describe an order the customer cannot view. Validate ownership before calling the carrier.",
  "exercise": true
 }
];
