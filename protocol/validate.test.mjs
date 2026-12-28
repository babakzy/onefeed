import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { formatError, validateDocument, validateItem } from "./validate.mjs";

const protocolDir = dirname(fileURLToPath(import.meta.url));
const examplesDir = join(protocolDir, "examples");
const tempDirs = [];

function example(name) {
  return JSON.parse(readFileSync(join(examplesDir, name), "utf8"));
}

function tempJson(name, value) {
  const directory = mkdtempSync(join(tmpdir(), "onefeed-protocol-"));
  tempDirs.push(directory);
  const file = join(directory, name);
  writeFileSync(file, JSON.stringify(value, null, 2));
  return file;
}

after(() => {
  for (const directory of tempDirs) rmSync(directory, { recursive: true, force: true });
});

for (const file of readdirSync(examplesDir)
  .filter((name) => name.endsWith(".json"))
  .sort()) {
  test(`example ${file} passes validation`, () => {
    const results = validateDocument(example(file));
    assert.deepEqual(
      results.flatMap((result) => result.errors.map((error) => formatError(result.id, error))),
      [],
    );
  });
}

test("array input validates every item and reports the bad item's id", () => {
  const good = example("linkedin-engage.json");
  const bad = structuredClone(good);
  bad.id = "itm_bad_array";
  bad.sentence[0].index = 5;

  const results = validateDocument([good, bad]);
  assert.equal(results.length, 2);
  assert.equal(results[0].errors.length, 0);
  assert.equal(results[1].id, "itm_bad_array");
  assert.ok(results[1].errors.some((error) => error.path === "sentence[0].index"));
});

test("person part index out of range fails with item id and field", () => {
  const item = example("linkedin-engage.json");
  item.id = "itm_bad_index";
  item.sentence[0] = { type: "person", index: 1 };

  const results = validateDocument(item);
  const errors = results[0].errors.map((error) => formatError(results[0].id, error));
  assert.deepEqual(errors, [
    "itm_bad_index: sentence[0].index: person index 1 is out of range; people has 1 entry",
  ]);
});

test("company part with company: null fails with item id and field", () => {
  const item = example("linkedin-engage.json");
  item.id = "itm_bad_company";
  item.sentence = [
    { type: "person", index: 0 },
    { type: "text", value: " at " },
    { type: "company" },
  ];

  const results = validateDocument(item);
  const errors = results[0].errors.map((error) => formatError(results[0].id, error));
  assert.deepEqual(errors, [
    "itm_bad_company: sentence[2]: company part is only allowed when company is not null",
  ]);
});

test("bad brand color fails with item id and field", () => {
  const item = example("upwork-outreach.json");
  item.id = "itm_bad_color";
  item.sourceBrandColor = "green";

  const results = validateDocument(item);
  const errors = results[0].errors.map((error) => formatError(results[0].id, error));
  assert.deepEqual(errors, [
    'itm_bad_color: sourceBrandColor: must match pattern ^#[0-9A-Fa-f]{6}$ (got "green")',
  ]);
});

test("empty sentence fails with item id and field", () => {
  const item = example("upwork-outreach.json");
  item.id = "itm_empty_sentence";
  item.sentence = [];

  const results = validateDocument(item);
  const errors = results[0].errors.map((error) => formatError(results[0].id, error));
  assert.deepEqual(errors, ["itm_empty_sentence: sentence: must contain at least 1 item"]);
});

test("missing required field and bad URI are reported with field paths", () => {
  const item = example("upwork-outreach.json");
  delete item.sourceName;
  item.sourceUrl = "not a url";

  const errors = validateItem(item);
  const paths = errors.map((error) => error.path).sort();
  assert.deepEqual(paths, ["sourceName", "sourceUrl"]);
});

test("cli validates the examples directory", () => {
  const result = spawnSync(process.execPath, [join(protocolDir, "validate.mjs"), examplesDir], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /feed\.json: ok \(4 items\)/);
  assert.match(result.stdout, /Validated 8 items in 5 files\./);
});

test("cli exits non-zero and prints the item id and field for a bad item", () => {
  const item = example("linkedin-engage.json");
  item.id = "itm_cli_bad";
  item.sentence[0].index = 9;
  const file = tempJson("bad.json", item);

  const result = spawnSync(process.execPath, [join(protocolDir, "validate.mjs"), file], {
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  assert.match(
    result.stderr,
    /itm_cli_bad: sentence\[0\]\.index: person index 9 is out of range; people has 1 entry/,
  );
});
