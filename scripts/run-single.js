#!/usr/bin/env node
/**
 * Run a single Taiko test file.
 *
 * Usage:
 *   node scripts/run-single.js tests/basic-navigation.js
 *   node scripts/run-single.js tests/form-submission.js --config docker
 *   node scripts/run-single.js --help
 */

const { execFileSync } = require("child_process");
const path = require("path");
const fs = require("fs");

function main() {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h") || args.length === 0) {
    console.log(`
Run a single Taiko headless browser test.

Usage:
  node scripts/run-single.js <test-file> [options]

Arguments:
  <test-file>          Path to the test file (e.g., tests/basic-navigation.js)

Options:
  --config <profile>   Configuration profile (default, docker)
  --help, -h           Show this help message

Examples:
  node scripts/run-single.js tests/basic-navigation.js
  node scripts/run-single.js tests/form-submission.js --config docker
`);
    process.exit(args.length === 0 ? 1 : 0);
  }

  const testFile = path.resolve(args[0]);

  if (!fs.existsSync(testFile)) {
    console.error(`Error: Test file not found: ${testFile}`);
    process.exit(1);
  }

  const testName = path.basename(testFile, ".js");
  console.log(`Running: ${testName}\n`);

  try {
    execFileSync(process.execPath, [testFile], {
      stdio: "inherit",
      env: { ...process.env },
      timeout: 120000,
    });
  } catch (_err) {
    process.exitCode = 1;
  }
}

main();
