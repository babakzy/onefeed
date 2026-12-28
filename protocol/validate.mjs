#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCHEMA_PATH = join(dirname(fileURLToPath(import.meta.url)), "schemas", "item.schema.json");

let cachedSchema;

export function loadSchema() {
  if (!cachedSchema) {
    cachedSchema = JSON.parse(readFileSync(SCHEMA_PATH, "utf8"));
  }
  return cachedSchema;
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function describeType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function valueSuffix(value) {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return ` (got ${JSON.stringify(value)})`;
  }
  return "";
}

function joinPath(parent, key) {
  return parent ? `${parent}.${key}` : key;
}

function arrayPath(parent, index) {
  return `${parent}[${index}]`;
}

function matchesType(value, type) {
  switch (type) {
    case "object":
      return isObject(value);
    case "array":
      return Array.isArray(value);
    case "string":
      return typeof value === "string";
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "integer":
      return Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    default:
      return false;
  }
}

function resolveRef(rootSchema, ref) {
  if (!ref.startsWith("#/")) {
    throw new Error(`Unsupported $ref "${ref}" (only local references are supported)`);
  }
  const segments = ref
    .slice(2)
    .split("/")
    .map((segment) => segment.replaceAll("~1", "/").replaceAll("~0", "~"));
  let current = rootSchema;
  for (const segment of segments) {
    current = current?.[segment];
  }
  if (current === undefined) {
    throw new Error(`Unresolved $ref "${ref}"`);
  }
  return current;
}

function isValidUri(value) {
  if (typeof value !== "string" || value.trim() !== value || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol.length > 1;
  } catch {
    return false;
  }
}

function isValidDateTime(value) {
  if (typeof value !== "string") return false;
  if (
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)
  ) {
    return false;
  }
  return !Number.isNaN(Date.parse(value));
}

function validateNode(value, schema, path, rootSchema) {
  if (schema === true) return [];
  if (schema === false) return [{ path, message: "is not allowed" }];

  if (schema.$ref) {
    return validateNode(value, resolveRef(rootSchema, schema.$ref), path, rootSchema);
  }

  const errors = [];

  if (schema.type !== undefined) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.some((type) => matchesType(value, type))) {
      errors.push({
        path,
        message: `must be of type ${types.join(" or ")} (got ${describeType(value)})`,
      });
      return errors;
    }
  }

  if ("const" in schema && value !== schema.const) {
    errors.push({ path, message: `must equal ${JSON.stringify(schema.const)}${valueSuffix(value)}` });
  }

  if (typeof value === "string") {
    if (typeof schema.minLength === "number" && value.length < schema.minLength) {
      errors.push({
        path,
        message: `must be at least ${schema.minLength} character(s) long`,
      });
    }
    if (schema.pattern !== undefined && !new RegExp(schema.pattern).test(value)) {
      errors.push({
        path,
        message: `must match pattern ${schema.pattern}${valueSuffix(value)}`,
      });
    }
    if (schema.format === "uri" && !isValidUri(value)) {
      errors.push({ path, message: `must be a valid URI${valueSuffix(value)}` });
    }
    if (schema.format === "date-time" && !isValidDateTime(value)) {
      errors.push({ path, message: `must be a valid date-time${valueSuffix(value)}` });
    }
  }

  if (typeof value === "number" && typeof schema.minimum === "number" && value < schema.minimum) {
    errors.push({ path, message: `must be at least ${schema.minimum}${valueSuffix(value)}` });
  }

  if (Array.isArray(value)) {
    if (typeof schema.minItems === "number" && value.length < schema.minItems) {
      errors.push({
        path,
        message: `must contain at least ${schema.minItems} item${schema.minItems === 1 ? "" : "s"}`,
      });
    }
    if (schema.items !== undefined) {
      value.forEach((entry, index) => {
        errors.push(
          ...validateNode(entry, schema.items, arrayPath(path, index), rootSchema),
        );
      });
    }
  }

  if (isObject(value)) {
    for (const requiredKey of schema.required ?? []) {
      if (!(requiredKey in value)) {
        errors.push({ path: joinPath(path, requiredKey), message: "is required" });
      }
    }
    const properties = schema.properties ?? {};
    for (const [key, propertySchema] of Object.entries(properties)) {
      if (key in value) {
        errors.push(
          ...validateNode(value[key], propertySchema, joinPath(path, key), rootSchema),
        );
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!(key in properties)) {
          errors.push({ path: joinPath(path, key), message: "is not allowed" });
        }
      }
    }
  }

  if (schema.oneOf) {
    const branchResults = schema.oneOf.map((branch) =>
      validateNode(value, branch, path, rootSchema),
    );
    const passing = branchResults.filter((branchErrors) => branchErrors.length === 0);
    if (passing.length > 1) {
      errors.push({ path, message: "must match exactly one allowed schema, but matched more" });
    } else if (passing.length === 0) {
      const best = branchResults.reduce((a, b) => (b.length < a.length ? b : a));
      errors.push(
        ...(best.length > 0 ? best : [{ path, message: "does not match any allowed schema" }]),
      );
    }
  }

  return errors;
}

/**
 * Validate one item against the JSON Schema and the cross-field rules in docs/feed.md.
 * Returns an array of { path, message } errors.
 */
export function validateItem(item, schema = loadSchema()) {
  const errors = validateNode(item, schema, "", schema);

  if (isObject(item)) {
    const people = Array.isArray(item.people) ? item.people : [];
    const sentence = Array.isArray(item.sentence) ? item.sentence : [];

    sentence.forEach((part, index) => {
      if (!isObject(part)) return;
      const partPath = arrayPath("sentence", index);

      if (part.type === "person" && Number.isInteger(part.index)) {
        if (part.index >= people.length) {
          errors.push({
            path: joinPath(partPath, "index"),
            message: `person index ${part.index} is out of range; people has ${people.length} ${
              people.length === 1 ? "entry" : "entries"
            }`,
          });
        }
      }

      if (part.type === "company" && item.company === null) {
        errors.push({
          path: partPath,
          message: "company part is only allowed when company is not null",
        });
      }
    });
  }

  return errors;
}

function itemLabel(item, index, isArray) {
  if (isObject(item) && typeof item.id === "string" && item.id.trim() !== "") {
    return item.id;
  }
  return isArray ? `item[${index}]` : "item";
}

/**
 * Validate a single item or an array of items.
 * Returns one entry per item: { index, id, errors }.
 */
export function validateDocument(document, schema = loadSchema()) {
  const isArray = Array.isArray(document);
  const items = isArray ? document : [document];
  return items.map((item, index) => ({
    index,
    id: itemLabel(item, index, isArray),
    errors: validateItem(item, schema),
  }));
}

/** Format one validation result line, e.g. "itm_02: sentence[0].index: ...". */
export function formatError(id, error) {
  return `${id}: ${error.path || "item"}: ${error.message}`;
}

function collectJsonFiles(target) {
  const stats = statSync(target);
  if (stats.isFile()) return [target];
  if (!stats.isDirectory()) return [];

  const files = [];
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    const fullPath = join(target, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsonFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

function main(argv) {
  if (argv.length === 0 || argv.includes("-h") || argv.includes("--help")) {
    console.log("Usage: node protocol/validate.mjs <file-or-directory> [...]");
    console.log("Validates OneFeed items against protocol/schemas/item.schema.json.");
    process.exit(argv.length === 0 ? 1 : 0);
  }

  const schema = loadSchema();
  let checkedFiles = 0;
  let checkedItems = 0;
  let failedFiles = 0;

  for (const rawTarget of argv) {
    const target = resolve(rawTarget);
    let files;
    try {
      files = collectJsonFiles(target);
    } catch (error) {
      console.error(`${rawTarget}: cannot read: ${error.message}`);
      failedFiles += 1;
      continue;
    }
    if (files.length === 0) {
      console.error(`${rawTarget}: no JSON files found`);
      failedFiles += 1;
      continue;
    }

    for (const file of files) {
      const displayPath = relative(process.cwd(), file) || file;
      checkedFiles += 1;
      let document;
      try {
        document = JSON.parse(readFileSync(file, "utf8"));
      } catch (error) {
        console.error(`${displayPath}: invalid JSON: ${error.message}`);
        failedFiles += 1;
        continue;
      }

      const results = validateDocument(document, schema);
      checkedItems += results.length;
      const failed = results.filter((result) => result.errors.length > 0);

      if (failed.length === 0) {
        console.log(
          `${displayPath}: ok (${results.length} item${results.length === 1 ? "" : "s"})`,
        );
        continue;
      }

      failedFiles += 1;
      console.error(
        `${displayPath}: ${failed.reduce((sum, result) => sum + result.errors.length, 0)} error(s)`,
      );
      for (const result of failed) {
        for (const error of result.errors) {
          console.error(`  ${formatError(result.id, error)}`);
        }
      }
    }
  }

  console.log(
    `Validated ${checkedItems} item${checkedItems === 1 ? "" : "s"} in ${checkedFiles} file${
      checkedFiles === 1 ? "" : "s"
    }.`,
  );

  if (failedFiles > 0) {
    console.error(`${failedFiles} file(s) failed validation.`);
    process.exit(1);
  }
}

const invokedDirectly =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  main(process.argv.slice(2));
}
