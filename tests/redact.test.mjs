import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { redactLog } from "../src/redact.mjs";

const sample = readFileSync(new URL("../examples/sample.log", import.meta.url), "utf8");
const expected = readFileSync(new URL("../examples/expected.log", import.meta.url), "utf8");
test("documented example matches exactly", () => assert.equal(redactLog(sample), expected));
test("unknown home still masks standard macOS, Linux and Windows paths", () => {
  for (const path of ["/Users/Example Person/notes", "/home/person/notes", "C:\\Users\\Example Person\\notes"])
    assert.match(redactLog(path), /^~[\\/]notes$/);
});
test("custom home stops at a directory boundary", () => {
  assert.equal(redactLog("/custom/me.a/n", {home:"/custom/me.a/"}), "~/n");
  assert.equal(redactLog("/custom/me.ab/n", {home:"/custom/me.a"}), "/custom/me.ab/n");
});
test("nested JSON masks key values and keeps operational fields", () => {
  const source = {steps:[{API_KEY:"fixture", attempt:2, headers:{Authorization:"fixture"}}]};
  assert.deepEqual(JSON.parse(redactLog(JSON.stringify(source,null,2))), {steps:[{API_KEY:"[redacted]",attempt:2,headers:{Authorization:"[redacted]"}}]});
});
test("handles labeled text and bearer or JWT-like tokens", () => {
  for (const input of ["password: example phrase", "set-cookie: example; next=demo", "debug api-key=example"]) assert.ok(!redactLog(input).includes("example"));
  assert.equal(redactLog("debug Bearer abc.demo"), "debug Bearer [redacted]");
  assert.equal(redactLog("log eyJabc123.demo.signature"), "log [redacted]");
});
test("a home directory before a credential label cannot hide the label from the scrubber", () => {
  assert.equal(redactLog("path=/Users/Example Person token=fixture/private"), "path=~ token=[redacted]");
});
test("stdin emits only the reviewed output", () => {
  const result=spawnSync(process.execPath, ["cli.mjs", "-"], {input:sample,encoding:"utf8",cwd:new URL("..",import.meta.url)});
  assert.equal(result.status,0); assert.equal(result.stdout,expected); assert.equal(result.stderr,"");
});
