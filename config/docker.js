/**
 * Taiko configuration for Docker and CI/CD environments.
 *
 * Extends the default config with settings required for containerized
 * execution where Chrome runs without a display server and with
 * restricted permissions.
 *
 * Usage:
 *   node scripts/run-tests.js --config docker
 *
 * Alternatively, set environment variables directly:
 *   TAIKO_BROWSER_ARGS="--no-sandbox,--disable-dev-shm-usage,--disable-gpu"
 */

const defaultConfig = require("./default");

module.exports = {
  ...defaultConfig,

  /** Longer navigation timeout for slower CI runners. */
  navigationTimeout: 60000,

  /** Longer retry timeout for CI environments under load. */
  retryTimeout: 20000,

  /** Never highlight in CI — no visible browser. */
  highlightOnAction: false,

  /**
   * Chrome launch arguments required for Docker containers.
   *
   * --no-sandbox           Disables the Chrome sandbox (required when running as root)
   * --disable-dev-shm-usage  Uses /tmp instead of /dev/shm (avoids 64MB shm limit)
   * --disable-gpu          Disables GPU acceleration (no GPU in containers)
   * --disable-setuid-sandbox  Additional sandbox restriction removal
   * --no-first-run         Skips Chrome first-run experience
   * --no-zygote            Disables zygote process forking
   */
  browserArgs: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--disable-setuid-sandbox",
    "--no-first-run",
    "--no-zygote",
  ],
};
