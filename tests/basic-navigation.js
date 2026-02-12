/**
 * Basic Navigation Test
 *
 * Demonstrates headless browser navigation using Taiko:
 * - Opening a page
 * - Clicking links
 * - Verifying page content
 *
 * Usage:
 *   node scripts/run-single.js tests/basic-navigation.js
 */

const { goto, click, link, text, currentURL } = require("taiko");
const assert = require("assert").strict;
const { launch, shutdown, captureScreenshot } = require("../src/helpers/browser");

(async () => {
  try {
    await launch();
    console.log("  [1/4] Browser launched in headless mode");

    // Step 1: Navigate to the target page.
    await goto("https://the-internet.herokuapp.com");
    console.log("  [2/4] Navigated to the-internet.herokuapp.com");

    // Step 2: Verify the page loaded by checking for known text.
    assert.ok(
      await text("Welcome to the-internet").exists(),
      "Landing page heading should be visible"
    );
    console.log("  [3/4] Landing page heading verified");

    // Step 3: Click a link and verify navigation occurred.
    await click(link("Form Authentication"));
    const url = await currentURL();
    assert.ok(
      url.includes("/login"),
      `Expected URL to contain /login, got ${url}`
    );
    console.log("  [4/4] Navigated to login page via link click");

    console.log("  PASS: basic-navigation");
  } catch (err) {
    console.error(`  FAIL: basic-navigation — ${err.message}`);
    await captureScreenshot("basic-navigation");
    process.exitCode = 1;
  } finally {
    await shutdown();
  }
})();
