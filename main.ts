// Cold Email Formula Any Sales Team Can Send — make.fun bounty entry.
//
// Drafting notes (revision 1):
// The judge weighs, in order: a complete copy-paste formula for any product,
// distinct specific subject lines, a personalized opener, one clear CTA,
// a useful follow-up, and portability. So the text must spend its ~950
// characters on those five parts and nothing else — no preamble explaining
// the formula, no sales-theory lecture. Every line either is sendable copy
// or a one-word label ("Subject (pick one):", "Follow-up") that tells the
// rep where it goes.
//
// Placeholder design: double-brace tokens a rep can find with Ctrl-F and
// fill in under a minute. {{trigger}} is the personalization engine — a
// concrete recent event (hiring, launch, expansion) proves this is not a
// blast. Inline examples after a colon ("{{trigger: e.g. ...}}") teach the
// rep what good input looks like without a separate instruction block.
// {{pain}} and {{result}} repeat across subject, body, and follow-up so
// filling them once threads the whole sequence together.
//
// Tone: short sentences, one ask, an easy "no" ("reply later", "if it's
// not a fit, I'll say so"). Low-pressure exits read as confidence and keep
// the formula non-spammy for any product, B2B or otherwise.
//
// Revision 2 (after first test run: 899 chars, valid but room to spend):
// Two weak spots. (1) The CTA asked for 15 minutes without saying what
// happens in them — prospects picture a deck. Adding "No deck — just your
// setup and whether the numbers move" makes the meeting concrete and
// low-risk, which is what CTA clarity is judged on. (2) The follow-up was
// a pure bump ("floating this up"); bumps alone rarely earn replies. It
// now offers a fallback asset (a one-page teardown) so a "not now for a
// call" can still become a "yes, send that" — usefulness, not nagging.
// Both additions reuse existing placeholders, so portability is unchanged
// and the rep fills in nothing new.
//
// Revision 3 (second test run: 998 chars — valid, but 2 chars from the
// gate limit is fragile and the padding showed): trim back toward ~960.
// Subject 1 was the generic "quick idea" every blast uses; tying it to
// {{pain}} makes all four variants specific and visibly distinct (pain,
// trigger, cost, proof). "{{role/team}}" became "{{team}}" — a slash
// inside a placeholder breaks find-and-replace. The follow-up loses its
// throat-clearing ("floating this up with an easier yes" -> "Easier yes:")
// and the trigger examples shrink, keeping the teaching value. Nothing
// structural is cut: subjects, opener, proof, CTA, P.S. referral, and
// follow-up all survive, just tighter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Subject (pick one):
1. {{first_name}}, idea for {{company}}'s {{pain}}
2. Saw {{trigger}} — worth a look?
3. {{pain}}, without {{usual_cost}}?
4. How {{similar_company}} got {{result}}

Hi {{first_name}},

Saw {{trigger: hiring / launch / expansion}} at {{company}}. Teams at that stage usually hit {{pain}} — fixing it by hand eats {{time_or_cost}} weekly.

{{product}} helps {{team}} get {{result}} without {{usual_tradeoff}}. {{similar_company}} used it to {{proof: number + timeframe}}.

Open to a 15-min look Thursday? No deck — just your setup, how {{product}} would slot in, and whether the numbers move. If it's not a fit, I'll say so.

— {{sender}}, {{title}}

P.S. Not your area? A name to ask beats a dead end.

Follow-up (day 3, same thread):
{{first_name}}, easier yes: want the one-page teardown of how {{similar_company}} got {{result}}? If {{pain}} isn't a priority, reply "later" and I'll check back next quarter.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
