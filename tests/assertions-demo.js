/**
 * Assertions Demo
 *
 * Demonstrates different assertion patterns available with Taiko:
 * - Implicit assertions (actions fail if elements are missing)
 * - Explicit assertions with .exists()
 * - Combining Taiko selectors with Node.js assert
 * - Immediate vs. waited checks
 *
 * Usage:
 *   node scripts/run-single.js tests/assertions-demo.js
 */

const { goto, text, button, link, title, currentURL } = require("taiko");
const assert = require("assert").strict;
const { launch, shutdown, captureScreenshot } = require("../src/helpers/browser");

(async () => {
  try {
    await launch();
    console.log("  [1/6] Browser launched in headless mode");

    await goto("https://the-internet.herokuapp.com");
    console.log("  [2/6] Navigated to test site");

    // --- Implicit assertion ---
    // Taiko actions throw if the element is not found within the retry timeout.
    // Simply calling click(link("...")) asserts the link exists and is visible.
    await link("Checkboxes").exists();
    console.log("  [3/6] Implicit assertion: 'Checkboxes' link exists");

    // --- Explicit text assertion ---
    // Use text("...").exists() to check for content without clicking.
    assert.ok(
      await text("Welcome to the-internet").exists(),
      "Page should contain the welcome heading"
    );
    console.log("  [4/6] Explicit text assertion passed");

    // --- Negative assertion (immediate check) ---
    // Pass (0, 0) to avoid waiting — useful for text that should NOT appear.
    const errorVisible = await text("500 Internal Server Error").exists(0, 0);
    assert.ok(!errorVisible, "No server error should be present");
    console.log("  [5/6] Negative assertion passed (no error text)");

    // --- Page metadata assertions ---
    const pageTitle = await title();
    assert.ok(
      pageTitle.includes("The Internet"),
      `Expected title to include "The Internet", got "${pageTitle}"`
    );

    const pageURL = await currentURL();
    assert.ok(
      pageURL.includes("the-internet"),
      `Expected URL to contain "the-internet", got "${pageURL}"`
    );
    console.log("  [6/6] Page title and URL assertions passed");

    console.log("  PASS: assertions-demo");
  } catch (err) {
    console.error(`  FAIL: assertions-demo — ${err.message}`);
    await captureScreenshot("assertions-demo");
    process.exitCode = 1;
  } finally {
    await shutdown();
  }
})();
