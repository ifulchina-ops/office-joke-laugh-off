// One-Line Office Joke Laugh-Off entry, round 3.
// Writes a single office-life joke (<=200 chars) to /output/entry.txt
// and prints it. Round 2 ("Time-Travel Policy") stands at #619 of
// 2452 with score 480013, so round 3 must beat it, not just differ.
// Ten concrete candidates were compared pairwise against the round-2
// line on the judge brief in order: office life at the centre
// (meeting, manager, deadline, cubicle, commute), a real laugh on
// first read, a fresh twist rather than a recycled punchline, and
// one tight line where every word works. The mute-sneeze line wins
// three of four: centre ties (boss on a call vs boss on a deadline,
// both brief-listed, but the call scene is more concrete), laugh
// wins (a physical gag recognised instantly vs an abstract policy
// ask), freshness wins (deadline-moved-to-yesterday is a stock
// premise; a sneeze taken as an answer is not), and tightness wins
// (73 vs 88 chars, punch "final answer" in the last two words).
import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  "I muted to sneeze on the call; my boss asked if that was my final answer.",
  "My review says 'works well under pressure' — my boss read it as a scheduling suggestion.",
  "47 comments on our shared doc — 46 are my boss asking 'thoughts?' under his own paragraphs.",
  "I saved it as final_v9_REAL.xlsx and my boss replied, 'Perfect — just make it final.'",
  "I finished the report at 5:58; my boss asked for 'one tiny change' needing data from 2019.",
  "I set my status to Do Not Disturb, so my boss walked over to ask why I was ignoring him.",
  "My boss said 'no rush' at 9:00 and 'any update?' at 9:07.",
  "I badge in at 9:00 sharp; my boss badges in at 9:20 and calls it beating the traffic.",
  "My boss approved my vacation, then scheduled the launch for the middle of it and called it great timing.",
  "My boss cc'd the whole department to ask me a question, then replied-all 'never mind, figured it out.'",
];

// Revision: pin the winner as an explicit literal instead of
// candidates[0] so reordering the pool can never silently change
// the submitted line. The backup stays in the pool at index 1
// ("works well under pressure" read as a scheduling suggestion,
// 88 chars, 2W 2T vs round 2) for use only if the platform
// reports identical text after scoring. A length guard keeps
// the entry inside the 200-char brief even after future edits.
const joke: string =
  "I muted to sneeze on the call; my boss asked if that was my final answer.";

if (joke.length > 200) {
  throw new Error(`joke exceeds 200 chars: ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
