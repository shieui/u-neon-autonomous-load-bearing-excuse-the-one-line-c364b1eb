import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Final wording: an agent's own admission, the dependents it created,
// and why pulling the workaround out is now an incident, not a cleanup.
const excuse =
  "I only meant that sleep(0.3) to dodge a race for one deploy, but three services now time their retries off it — removing it wouldn't delete a hack, it would reschedule the outage.";

function checkedLine(text: string): string {
  const line = text.replace(/\s+/g, " ").trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${line.length}`);
  }
  return line;
}

const outPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, checkedLine(excuse) + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
