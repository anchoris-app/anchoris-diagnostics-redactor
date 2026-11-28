import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { redactLog } from "./src/redact.mjs";

const args = process.argv.slice(2);
if (args.length !== 1 || args[0] === "--help") {
  console.error("Usage: node cli.mjs <log-file | ->");
  process.exitCode = args[0] === "--help" ? 0 : 1;
} else {
  try {
    const input = readFileSync(args[0] === "-" ? 0 : args[0], "utf8");
    let home = "";
    try { home = homedir(); } catch { /* Standard home paths still use the fallback. */ }
    process.stdout.write(redactLog(input, { home }));
  } catch {
    console.error("Could not process this log. Check that the input is readable UTF-8 text.");
    process.exitCode = 1;
  }
}
