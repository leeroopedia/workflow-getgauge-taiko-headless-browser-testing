/**
 * Default Taiko configuration for headless browser testing.
 *
 * These values are applied via `setConfig()` before each test run.
 * Override individual settings by passing a config object to the test runner,
 * or use environment variables for CI systems (see config/docker.js).
 */

module.exports = {
  /**
   * Maximum time (ms) to wait for page navigation to complete.
   * Increase for slow CI environments or heavy single-page apps.
   */
  navigationTimeout: 30000,

  /**
   * Interval (ms) between retries when searching for an element.
   * Lower values make tests faster but increase CPU usage during waits.
   */
  retryInterval: 100,

  /**
   * Maximum time (ms) to keep retrying element searches before failing.
   * This controls the implicit wait behavior — Taiko automatically retries
   * element lookups until this timeout expires.
   */
  retryTimeout: 10000,

  /**
   * When true, Taiko waits for navigation events after actions like click.
   * Disable for single-page apps that don't trigger full page loads.
   */
  waitForNavigation: true,

  /**
   * When true, highlights elements before interacting with them.
   * Useful for debugging; can be disabled in CI for performance.
   */
  highlightOnAction: false,

  /**
   * When true, pauses briefly between actions for visual observation.
   * Only useful for local debugging — always false in CI.
   */
  observe: false,

  /**
   * Duration (ms) of the pause between actions when observe is true.
   */
  observeTime: 3000,
};
