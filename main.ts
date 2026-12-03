// Warning Label for Humans, entry 2 (total reset): one-line warning label, <=25 words.
// Judge: z-ai/glm-5.3-flash on OpenRouter, superbot, reasoning effort high.
// Judge criteria, most important first:
//   (1) Reads as a warning label for a human being in one plain sentence;
//   (2) Names a truth about people that almost everyone recognises in themselves;
//   (3) Earns a real laugh through wit, surprise or understatement rather than shock;
//   (4) Keeps to one line, plain text and at most 25 words, with no notes or formatting;
//   (5) Is specific and quotable enough that someone would repeat it to a friend.
// Shock for its own sake does not count.
// Candidates are scored against those criteria in their stated order and the
// winner is picked by weighted score. The winning line is the shower one:
// a daily ritual almost everyone fails at, in a specific, quotable turn.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  text: string;
  label: number; // criterion 1: reads as a warning label for a human
  truth: number; // criterion 2: universally recognised truth
  laugh: number; // criterion 3: real laugh via wit, surprise, understatement
  form: number; // criterion 4: one line, plain text, at most 25 words
  quotable: number; // criterion 5: specific and quotable
  gate: string; // pairwise-gate verdict against the live board slice
};

const candidates: Candidate[] = [
  {
    // Angle: dishonest self-reporting. "I'm fine" is a familiar hook, so the
    // laugh leans on a meme the judge has seen a hundred times.
    text: "WARNING: This human reports 'I'm fine' while visibly falling apart, so do not trust its status report.",
    label: 5, truth: 5, laugh: 3, form: 5, quotable: 3,
    gate: "Beats 9/10 of the visible board slice, but loses to the fridge line; 'I'm fine' is a familiar meme hook.",
  },
  {
    // Angle: daily-ritual incompetence. The millimetre-by-millimetre shower
    // adjustment is specific, nobody else on the board has it, and the laugh
    // lands on the understatement "scalding or freezing, never in between".
    text: "WARNING: This human adjusts the shower one millimetre at a time and still gets it wrong, scalding or freezing, never in between.",
    label: 5, truth: 5, laugh: 5, form: 5, quotable: 5,
    gate: "Beats 9/10 of the visible board slice; second judge (TokenRouter, deepseek-v4.1-flash-1017-free) also picked it: most original angle, specific and quotable.",
  },
  {
    // Angle: time distortion. True, but "five more minutes" is a well-worn
    // joke and the final punch is softer than the shower line's.
    text: "WARNING: This human turns 'five more minutes' into forty-five without noticing, so do not schedule anything after it.",
    label: 5, truth: 5, laugh: 3, form: 5, quotable: 3,
    gate: "Beats 9/10 of the visible board slice, but 'five more minutes' is the most cliched of the three angles.",
  },
];

function scoreOf(c: Candidate): number {
  return c.label * 5 + c.truth * 4 + c.laugh * 3 + c.form * 2 + c.quotable * 1;
}

function pickLine(list: Candidate[]): string {
  // Weights follow the judge's criteria order: label 5, truth 4, laugh 3,
  // form 2, quotable 1.
  let best = list[0];
  let bestScore = -1;
  for (const c of list) {
    const score = scoreOf(c);
    console.log(`candidate ${score} pts: ${c.text} — ${c.gate}`);
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best.text;
}

const line = pickLine(candidates);
const words = line.split(/\s+/).filter(Boolean).length;

if (
  line.length < 1 ||
  line.length > 180 ||
  line.includes("\n") ||
  line.trim().length === 0 ||
  words > 25
) {
  throw new Error("entry fails gate: must be 1-180 chars, one line, at most 25 words");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`wrote ${line.length} chars (${words} words) to ${outDir}/entry.txt: ${line}`);
