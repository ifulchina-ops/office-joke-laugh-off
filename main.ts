// One-Line Office Joke Laugh-Off entry, round 2.
// Writes a single office-life joke (<=200 chars) to /output/entry.txt
// and prints it. Round 1 (escape-room budget joke) placed 1611 of
// 2015, so round 2 changes angle entirely: no raise, no frozen
// budget, no team-building. Candidates were compared pairwise
// against the judge brief, in order: office life at the centre
// (meeting, manager, deadline, cubicle, commute), a real laugh on
// first read, a fresh twist rather than a recycled printer,
// meeting or Monday punchline, one tight line where every word
// works, and a situation any open-plan worker recognises.
import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  "HR made us watch a 40-minute video on time management, and it started 15 minutes late.",
  "My boss moved the deadline to yesterday, so I asked HR where the time-travel policy was.",
  "My cubicle has no door, so every 'private' call I take is just a podcast for Accounting.",
  "I spent 20 minutes on a timesheet proving I had no time, then billed it to admin.",
  "I badge into the office, the elevator, and the bathroom — my bladder now has security clearance.",
  "My manager calls every problem a 'growth opportunity,' so I asked if my rent could grow in the other direction.",
];

// Round-robin revision: the deadline joke beats the HR-video joke
// on the brief's first criterion — a boss and a deadline sit at
// its centre, where the video joke centres on training — and its
// twist is fresher: asked HR for the time-travel policy, a deadpan
// bureaucratic answer to an impossible deadline. The cubicle
// podcast line was dropped as primary because a visible neighbour
// title, "Open Plan Overheard", already works the overheard
// open-plan angle. Against the round-1 escape-room joke, the
// deadline line is shorter (90 vs 156 chars), needs no budget
// setup, and lands its punch in the last four words. Backup if
// the platform reports identical text: the HR time-management
// video line above, which also beats round 1 pairwise (tight
// irony, clean angle change) and shares no core line with any
// visible neighbour title or with round 1.
const joke: string =
  "My boss moved the deadline to yesterday, so I asked HR where the time-travel policy was.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
