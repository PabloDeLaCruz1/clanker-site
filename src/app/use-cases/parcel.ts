/** Fictional case. The carrier record is the only variable; neither path sends a reply. */
export const stages = [
  {
    title: "Capture",
    question: "What do we know?",
    label: "Order record",
    missing: {
      headline: "The tracking page is blank.",
      detail: "Order #472 was due Tuesday. It’s Wednesday, and the customer says the parcel never arrived.",
      output: "Due: Tuesday  /  Last scan: none\nLocation: unknown",
    },
    depot: {
      headline: "A scan puts it at the depot.",
      detail: "Order #472 was due Tuesday. The customer still hasn’t received it. A new scan adds one fact to the record.",
      output: "Due: Tuesday  /  Last scan: Wed 09:42\nLocation at scan: North Depot",
    },
  },
  {
    title: "Decide",
    question: "Who takes the next step?",
    label: "Suggested handoff",
    missing: {
      headline: "Ask shipping to investigate.",
      detail: "There’s no scan to show the carrier took possession. The shipping team can check the pickup manifest first.",
      output: "Shipping → Check whether order #472 left the warehouse.",
    },
    depot: {
      headline: "Ask the carrier for an ETA.",
      detail: "The depot scan confirms a handoff. Support can now ask the carrier about the delay without guessing a delivery date.",
      output: "Support → Request an updated estimate using the 09:42 depot scan.",
    },
  },
  {
    title: "Execute",
    question: "What can we say?",
    label: "Draft reply",
    missing: {
      headline: "Acknowledge the delay.",
      detail: "The draft avoids guessing where the parcel is or promising a replacement.",
      output: "“Sorry your order is late. I can’t see a carrier scan yet. Let me check with our shipping team.”",
    },
    depot: {
      headline: "Share the last known stop.",
      detail: "The draft can cite the depot scan. It can’t say the parcel is out for delivery.",
      output: "“Sorry your order is late. It reached North Depot at 9:42 this morning. I’ll ask the carrier for an updated estimate.”",
    },
  },
  {
    title: "Monitor",
    question: "What would change the plan?",
    label: "Follow-up rule",
    missing: {
      headline: "Watch for a first scan.",
      detail: "A carrier scan would move the case to support. Until then, shipping owns the investigation.",
      output: "If no scan appears by noon, ask the shipping lead to review the pickup.",
    },
    depot: {
      headline: "Watch for a delivery estimate.",
      detail: "The parcel reached the depot. A dispatch scan or a carrier response could now change the customer update.",
      output: "If there’s no update by noon, ask support to follow up with the carrier.",
    },
  },
  {
    title: "Report",
    question: "What stays on the record?",
    label: "Shift note",
    missing: {
      headline: "Open with shipping.",
      detail: "Record what’s missing and who should check next so the next shift doesn’t reopen the same investigation.",
      output: "#472 · No carrier scan. Shipping to verify pickup by noon. Reply pending review.",
    },
    depot: {
      headline: "Open with support.",
      detail: "Leave a timestamp and the unanswered question. A depot scan alone doesn’t close the case.",
      output: "#472 · North Depot at 09:42. Support to check ETA by noon. Reply pending review.",
    },
  },
] as const;
