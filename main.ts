// The excuse: a goldfish that faked its death twice, two funerals,
// and a tiny will reading nobody was allowed to skip.
// Offline and deterministic; every run writes the identical line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const GATE_LIMIT = 200;

const excuse =
  "My goldfish faked its own death twice, so I stayed for both funerals and the tiny will reading.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.length > GATE_LIMIT) {
    throw new Error(`line runs ${text.length} chars, past the ${GATE_LIMIT} gate`);
  }
  if (/[\r\n]/.test(text)) throw new Error("line must be one line only");
}

validate(excuse);
// The goldfish is fine. It has attended both of its own funerals.
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, excuse, "utf8");
