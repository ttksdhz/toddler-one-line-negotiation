"use strict";

// Deterministic entry generator for the make.fun bounty
// "Toddler's One-Line Negotiation".
// The one-liner is assembled from parts so the negotiation logic
// (condition -> authority -> loophole) stays readable, while the
// output is always exactly the final submission sentence.

const CONDITION = "I'll go to bed when the moon does";
const AUTHORITY = "the moon told me";
const LOOPHOLE = "it needs one more story first";

function generateEntry() {
  return `${CONDITION} — and ${AUTHORITY} ${LOOPHOLE}.`;
}

module.exports = { generateEntry };
