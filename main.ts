// One-Line Office Joke Laugh-Off entry (round 3 revision).
// Writes a single office-life joke (<=200 chars) to /output/entry.txt
// and prints it.
//
// Round 1 standing entry scored 414081 at #1611/2015: the
// escape-room joke earned a polite smile, explained its own
// punchline, and lost to stronger house texts. This revision was
// picked by pairwise comparison against that standing line and
// against the judge brief: office-centred, earns a real laugh on
// first read, fresh twist instead of a recycled printer / meeting
// / Monday punchline, one tight line, relatable to anyone in an
// open-plan office this year.
//
// Gate notes from the live field (2,204 submissions, blind board):
// a "drowning -> Swimming Lessons invite" line and a Slack-status
// line already exist, so near-duplicates of those were dropped;
// thermostat, pizza-party, open-door, no-meeting-Friday and
// we're-a-family angles are saturated in the field. One existing
// unlimited-PTO entry uses a coffee analogy ("technically true,
// socially forbidden"); the winner below takes a different
// punchline (permission, approvals, guilty conscience, Tuesday),
// so it is not a copy of that line.
import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  "I booked the focus room to escape the open plan, and someone immediately booked a meeting in it — with me, to discuss my focus.",
  "My performance review said I need to 'show more ownership,' so I took the good chair from the meeting room; it's mine now, I own it.",
  "My manager marks every email 'urgent,' so I've started reading them in order of how much the subject line is shouting.",
  "Our hot-desking policy means I arrive at 7 a.m. to claim the one desk with a working monitor, a chair that adjusts, and no mysterious sticky patch.",
  "My company offers unlimited PTO, which means I need my manager's permission, three approvals, and a guilty conscience just to take a Tuesday.",
];

// Pairwise winner: the unlimited-PTO joke. It beats the standing
// escape-room line on the brief's order of criteria: the laugh is
// a snort of recognition rather than a polite smile (anyone with
// "unlimited" leave knows the permission-and-guilt ritual), the
// twist is fresh against a field full of printer, meeting and
// Monday material, and the rule-of-three build (permission,
// approvals, guilty conscience) lands on one specific, funny
// day. Backup if this line is ever flagged as a copy: the
// focus-room candidate above.
//
// Tightened in revision after the first test run: dropped the
// throat-clearing setup ("My company offers ... which means I
// need") so every word works, and closed on "a Tuesday off" so
// the specific day carries the punchline. 141 -> 120 chars; the
// smaller Size also wins the leaderboard's exact-tie break.
const joke: string =
  "Unlimited PTO means I need my manager's permission, three approvals, and a guilty conscience just to take a Tuesday off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
