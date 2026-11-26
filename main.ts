// Funniest Autocorrect Fail
// One line, under 200 characters, that reads as a hilarious autocorrect fail.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "I texted my landlord 'the sink is leaking' and autocorrect sent 'the sink is leaking soup.' He replied: 'What kind of soup?' The plumber comes Tuesday. The soup remains a mystery.";

if (line.length >= 200) {
  process.stderr.write(`autocorrect: line is ${line.length} characters, not under the 200 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`autocorrect: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
