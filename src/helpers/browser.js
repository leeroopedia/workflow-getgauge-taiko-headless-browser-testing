/**
 * Browser lifecycle helpers for Taiko headless testing.
 *
 * Provides a consistent way to open and close the browser across tests,
 * applying the chosen configuration profile and handling cleanup on failure.
 */

const {
  openBrowser,
  closeBrowser,
  setConfig,
  screenshot,
} = require("taiko");

const defaultConfig = require("../../config/default");

/**
 * Open a headless browser with the given configuration.
 *
 * @param {Object} [options={}] - Taiko openBrowser options.
 * @param {boolean} [options.headless=true] - Run in headless mode.
 * @param {string[]} [options.args] - Additional Chrome launch arguments.
 * @param {Object} [configOverrides={}] - Overrides applied via setConfig().
 * @returns {Promise<void>}
 *
 * @example
 *   const { launch } = require("../src/helpers/browser");
 *   await launch(); // headless with default config
 *   await launch({ headless: false }); // headful for debugging
 */
async function launch(options = {}, configOverrides = {}) {
  const config = { ...defaultConfig, ...configOverrides };

  // Apply runtime configuration before launching.
  setConfig({
    navigationTimeout: config.navigationTimeout,
    retryInterval: config.retryInterval,
    retryTimeout: config.retryTimeout,
    waitForNavigation: config.waitForNavigation,
    highlightOnAction: config.highlightOnAction,
    observe: config.observe,
    observeTime: config.observeTime,
  });

  const browserOptions = {
    headless: options.headless !== undefined ? options.headless : true,
    args: options.args || config.browserArgs || [],
    ...options,
  };

  await openBrowser(browserOptions);
}

/**
 * Close the browser. Safe to call even if the browser is not open.
 *
 * @returns {Promise<void>}
 */
async function shutdown() {
  try {
    await closeBrowser();
  } catch (_err) {
    // Browser may already be closed — ignore.
  }
}

/**
 * Capture a screenshot for failure diagnosis.
 *
 * @param {string} [name="failure"] - Base name for the screenshot file.
 * @param {string} [dir="reports"] - Directory to save the screenshot in.
 * @returns {Promise<void>}
 */
async function captureScreenshot(name = "failure", dir = "reports") {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const path = `${dir}/${name}-${timestamp}.png`;
  try {
    await screenshot({ path });
    console.log(`  Screenshot saved: ${path}`);
  } catch (_err) {
    console.warn("  Could not capture screenshot.");
  }
}

module.exports = { launch, shutdown, captureScreenshot };
