/**
 * Assertion helpers for Taiko headless browser tests.
 *
 * Taiko actions implicitly assert that target elements exist and are visible.
 * This module adds explicit assertion utilities for cases where you want to
 * verify content, element state, or page properties without performing an
 * action.
 */

const assert = require("assert").strict;
const { text, title, url, currentURL } = require("taiko");

/**
 * Assert that specific text is visible on the page.
 *
 * Uses Taiko's implicit wait mechanism: retries for up to `retryTimeout`
 * milliseconds before failing.
 *
 * @param {string} expected - Text that should be visible on the page.
 * @param {number} [retryInterval] - Override retry interval (ms).
 * @param {number} [retryTimeout] - Override retry timeout (ms).
 * @returns {Promise<void>}
 * @throws {AssertionError} If the text is not found within the timeout.
 *
 * @example
 *   await assertTextExists("Welcome back, Alice");
 */
async function assertTextExists(expected, retryInterval, retryTimeout) {
  const found = await text(expected).exists(retryInterval, retryTimeout);
  assert.ok(found, `Expected text "${expected}" to be visible on the page`);
}

/**
 * Assert that specific text is NOT present on the page.
 *
 * Uses an immediate check (0/0 timeouts) to avoid waiting for text that
 * should not appear.
 *
 * @param {string} unexpected - Text that should NOT be on the page.
 * @returns {Promise<void>}
 * @throws {AssertionError} If the text is found.
 *
 * @example
 *   await assertTextAbsent("Error: invalid credentials");
 */
async function assertTextAbsent(unexpected) {
  const found = await text(unexpected).exists(0, 0);
  assert.ok(!found, `Expected text "${unexpected}" to NOT be on the page`);
}

/**
 * Assert that the page title matches the expected value.
 *
 * @param {string} expected - Expected page title.
 * @returns {Promise<void>}
 *
 * @example
 *   await assertTitle("Dashboard - MyApp");
 */
async function assertTitle(expected) {
  const actual = await title();
  assert.strictEqual(actual, expected, `Expected title "${expected}", got "${actual}"`);
}

/**
 * Assert that the current URL contains the given substring.
 *
 * @param {string} substring - Substring expected in the URL.
 * @returns {Promise<void>}
 *
 * @example
 *   await assertURLContains("/dashboard");
 */
async function assertURLContains(substring) {
  const current = await currentURL();
  assert.ok(
    current.includes(substring),
    `Expected URL to contain "${substring}", got "${current}"`
  );
}

module.exports = {
  assertTextExists,
  assertTextAbsent,
  assertTitle,
  assertURLContains,
};
