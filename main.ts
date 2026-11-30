import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One line roasting tech/AI: autocomplete, the tool that finishes your
// sentences, escalates to finishing your thought and then your career.
// Specific target (not a printer/robot/cloud gag), surprise turn on the
// escalation, lean at 77 chars, clean final beat ("in that order").
const LINE =
  "Autocomplete finished my sentence, my thought, and my career — in that order.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return join(resolve(envDir), "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.trim() !== "") {
    return resolve(envPath);
  }
  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) {
      return join(p, "entry.txt");
    }
    return p;
  }
  return "/output/entry.txt";
}

function main(): void {
  // Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only
  // white space. Fail loudly instead of emitting an invalid entry.
  if (LINE.length < 1 || LINE.length > 160 || LINE.trim() === "") {
    throw new Error(
      `entry must be 1-160 non-blank characters, got ${LINE.length}`,
    );
  }
  const out = resolveOutputPath();
  const repoDir = dirname(fileURLToPath(import.meta.url));
  if (resolve(out) === resolve(join(repoDir, "entry.txt"))) {
    throw new Error("refusing to write entry.txt inside the repository");
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE + "\n", "utf8");
}

main();
