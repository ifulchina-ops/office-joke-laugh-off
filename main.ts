// One-Line Office Joke Laugh-Off entry.
// Writes a single office-life joke (<=200 chars) to /output/entry.txt
// and prints it. Candidate jokes were compared pairwise against the
// judge brief: office-centred, earns a real laugh, fresh twist,
// one tight line, relatable to open-plan office life.
import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  "My manager scheduled a 'quick sync' to discuss why our meetings take too long, and we're now on slide 47 of the agenda for that.",
  "I put 'per my last email' in a message, which is office for 'I have the receipts and I'm not afraid to forward them.'",
  "Our open-plan office has one quiet room, and it's been booked by the same guy for 'focus time' since 2019 — he naps with the lights off.",
  "The deadline moved up, the scope doubled, and my boss called it 'a great opportunity to be agile,' so I updated my LinkedIn during the standup.",
  "I asked for a raise and my manager said the budget was frozen, then approved a $4,000 team-building escape room we all wanted to escape from.",
];

// Pairwise winner: the escape-room joke. Freshest twist (the one
// team activity everyone wants to escape), specific ($4,000 budget
// after a frozen-budget refusal), tight single line, instantly
// relatable to anyone who has sat through forced team-building.
// Tightened in revision: "the one team activity we all wanted to
// escape" lands the double meaning harder than the first draft.
const joke: string =
  "I asked for a raise, my boss said the budget was frozen — then approved a $4,000 escape room for team-building, the one team activity we all wanted to escape.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
