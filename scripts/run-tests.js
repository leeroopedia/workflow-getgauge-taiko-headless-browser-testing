#!/usr/bin/env node
/**
 * Run all Taiko headless browser tests.
 *
 * Discovers test files in the tests/ directory, runs them sequentially,
 * and reports a summary of pass/fail results.
 *
 * Usage:
 *   node scripts/run-tests.js                     # default config
 *   node scripts/run-tests.js --config docker      # Docker/CI config
 *   node scripts/run-tests.js --help
 */

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const TESTS_DIR = path.resolve(__dirname, "../tests");

function parseArgs() {
  const args = process.argv.slice(2);
  const options = { config: "default" };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--config" && args[i + 1]) {
      options.config = args[++i];
    } else if (args[i] === "--help" || args[i] === "-h") {
      console.log(`
Taiko Headless Browser Test Runner

Usage:
  node scripts/run-tests.js [options]

Options:
  --config <profile>   Configuration profile (default, docker)
  --help, -h           Show this help message
`);
      process.exit(0);
    }
  }

  return options;
}

function discoverTests() {
  return fs
    .readdirSync(TESTS_DIR)
    .filter((f) => f.endsWith(".js"))
    .map((f) => path.join(TESTS_DIR, f))
    .sort();
}

function main() {
  const options = parseArgs();

  console.log("=".repeat(60));
  console.log("  Taiko Headless Browser Test Runner");
  console.log(`  Config: ${options.config}`);
  console.log("=".repeat(60));
  console.log();

  const testFiles = discoverTests();

  if (testFiles.length === 0) {
    console.log("No test files found in tests/");
    process.exit(0);
  }

  console.log(`Found ${testFiles.length} test file(s):\n`);

  const results = [];

  for (const testFile of testFiles) {
    const testName = path.basename(testFile, ".js");
    console.log(`--- ${testName} ---`);

    try {
      execFileSync(process.execPath, [testFile], {
        stdio: "inherit",
        env: { ...process.env },
        timeout: 120000,
      });
      results.push({ name: testName, status: "PASS" });
    } catch (_err) {
      results.push({ name: testName, status: "FAIL" });
    }

    console.log();
  }

  // Summary
  console.log("=".repeat(60));
  console.log("  Results");
  console.log("=".repeat(60));

  const passed = results.filter((r) => r.status === "PASS").length;
  const failed = results.filter((r) => r.status === "FAIL").length;

  for (const r of results) {
    const icon = r.status === "PASS" ? "+" : "x";
    console.log(`  [${icon}] ${r.name}: ${r.status}`);
  }

  console.log();
  console.log(`  Total: ${results.length}  Passed: ${passed}  Failed: ${failed}`);
  console.log("=".repeat(60));

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main();
