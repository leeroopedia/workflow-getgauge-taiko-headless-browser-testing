/**
 * Dynamic Content Test
 *
 * Demonstrates Taiko's implicit waiting for dynamically loaded content.
 * No explicit sleep or waitFor calls are needed — Taiko automatically
 * retries element searches until the configured retryTimeout expires.
 *
 * Usage:
 *   node scripts/run-single.js tests/dynamic-content.js
 */

const { goto, click, text, setConfig } = require("taiko");
const assert = require("assert").strict;
const { launch, shutdown, captureScreenshot } = require("../src/helpers/browser");

(async () => {
  try {
    await launch();
    console.log("  [1/5] Browser launched in headless mode");

    // Use a longer retry timeout for dynamically loaded content.
    setConfig({ retryTimeout: 15000 });

    // Step 1: Navigate to the dynamic loading example.
    await goto("https://the-internet.herokuapp.com/dynamic_loading/1");
    console.log("  [2/5] Navigated to dynamic loading page");

    // Step 2: Trigger the dynamic content load.
    await click("Start");
    console.log("  [3/5] Clicked 'Start' to trigger dynamic loading");

    // Step 3: Wait for the dynamically loaded text to appear.
    // Taiko retries automatically — no sleep() needed.
    assert.ok(
      await text("Hello World!").exists(),
      "Dynamically loaded text should appear after loading completes"
    );
    console.log("  [4/5] Dynamic text 'Hello World!' detected");

    // Step 4: Verify the loading indicator is gone (immediate check).
    const loadingVisible = await text("Loading...").exists(0, 0);
    assert.ok(!loadingVisible, "Loading indicator should have disappeared");
    console.log("  [5/5] Loading indicator no longer visible");

    console.log("  PASS: dynamic-content");
  } catch (err) {
    console.error(`  FAIL: dynamic-content — ${err.message}`);
    await captureScreenshot("dynamic-content");
    process.exitCode = 1;
  } finally {
    await shutdown();
  }
})();
