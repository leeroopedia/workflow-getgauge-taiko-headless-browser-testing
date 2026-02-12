/**
 * Configuration loader for the test runner.
 *
 * Resolves a configuration profile by name (e.g., "default", "docker")
 * and merges it with any runtime overrides.
 */

const path = require("path");

const CONFIG_DIR = path.resolve(__dirname, "../../config");

/**
 * Load a named configuration profile.
 *
 * @param {string} [profileName="default"] - Profile name matching a file
 *   in the config/ directory (without extension).
 * @returns {Object} Resolved configuration object.
 * @throws {Error} If the profile file does not exist.
 *
 * @example
 *   const config = loadConfig("docker");
 */
function loadConfig(profileName = "default") {
  const filePath = path.join(CONFIG_DIR, `${profileName}.js`);
  try {
    return require(filePath);
  } catch (err) {
    throw new Error(
      `Configuration profile "${profileName}" not found at ${filePath}. ` +
        `Available profiles: default, docker`
    );
  }
}

module.exports = { loadConfig };
