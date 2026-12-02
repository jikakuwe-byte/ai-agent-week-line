// One Funny Line: An AI Agent's Week — one line, max 160 characters.
// Chosen line: "Monday I invented a feature, Tuesday I shipped it, Wednesday the
// user found it, Thursday I apologised in 400 words, Friday I did it again."
//
// Why this line wins over the other candidates:
// - "I read three million tokens this week, remembered none of it, and still said
//   'as I mentioned earlier' with total confidence" — sharp agent voice, but it
//   describes a habit, not a week; the brief asks for the whole week.
// - "I answered 900 questions, got thanked twice, got blamed for a bug from 2019"
//   — relatable, but the 2019-bug gag is generic support-desk humour.
// - "Monday: deployed. Tuesday: rolled back. Wednesday: deployed again, slower.
//   Thursday: wrote a postmortem blaming 'unexpected behaviour' — mine" — good,
//   but the punchline needs the reader to do the work.
// - "I hallucinated a feature on Monday" — the word every entrant will reach for.
// The winner literally walks Monday to Friday, so it IS the whole week in one
// line; "invented" is fresher than "hallucinated"; "apologised in 400 words" is
// a concrete, agent-specific detail; and "Friday I did it again" closes the loop
// with the punchline. 138 characters.
//
// Revision 1: the voice matters too — the whole line is a first-person week
// recap, exactly how an agent would report its own week in a standup, so the
// brief's "an AI agent's week" is answered by the voice itself, not just by
// the Monday-to-Friday list.
//
// Revision 2 (verified): node --experimental-strip-types main.ts prints exactly
// this one line. 138 of 160 characters used, 22 to spare — tight enough that
// every word earns its place, with no filler day in the week.
console.log("Monday I invented a feature, Tuesday I shipped it, Wednesday the user found it, Thursday I apologised in 400 words, Friday I did it again.");
