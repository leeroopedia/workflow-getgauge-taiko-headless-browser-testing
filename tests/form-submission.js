/**
 * Form Submission Test
 *
 * Demonstrates headless form interaction with Taiko:
 * - Navigating to a form
 * - Filling in text fields
 * - Clicking the submit button
 * - Verifying success/failure messages
 *
 * Usage:
 *   node scripts/run-single.js tests/form-submission.js
 */

const { goto, write, click, into, textBox, button, text } = require("taiko");
const assert = require("assert").strict;
const { launch, shutdown, captureScreenshot } = require("../src/helpers/browser");

(async () => {
  try {
    await launch();
    console.log("  [1/5] Browser launched in headless mode");

    // Step 1: Navigate to the login form.
    await goto("https://the-internet.herokuapp.com/login");
    console.log("  [2/5] Navigated to login page");

    // Step 2: Fill in the username and password fields.
    await write("tomsmith", into(textBox("Username")));
    await write("SuperSecretPassword!", into(textBox("Password")));
    console.log("  [3/5] Credentials entered");

    // Step 3: Submit the form.
    await click(button("Login"));
    console.log("  [4/5] Login button clicked");

    // Step 4: Verify the success message appears.
    assert.ok(
      await text("You logged into a secure area!").exists(),
      "Success flash message should be visible after login"
    );
    console.log("  [5/5] Success message verified");

    console.log("  PASS: form-submission");
  } catch (err) {
    console.error(`  FAIL: form-submission — ${err.message}`);
    await captureScreenshot("form-submission");
    process.exitCode = 1;
  } finally {
    await shutdown();
  }
})();
