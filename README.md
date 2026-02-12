# Taiko Headless Browser Testing

> Write, configure, and run browser automation tests in headless mode for CI/CD pipelines and Docker containers using Taiko.

## Overview

### What is this?

A ready-to-use workflow for running end-to-end browser tests without a visible browser window. It uses [Taiko](https://github.com/getgauge/taiko) — a Node.js library that automates Chromium — to navigate web pages, fill forms, click buttons, and verify content, all running headlessly in the background.

### Why use this?

Manual browser testing does not scale. CI/CD pipelines need tests that run automatically, produce deterministic results, and work inside Docker containers where there is no display server. Taiko handles this by:

- **Smart selectors** — finds elements by visible text instead of brittle CSS/XPath selectors
- **Implicit waits** — automatically retries element searches for dynamic content, eliminating manual sleep calls
- **Headless by default** — runs without a browser window, ideal for CI servers
- **Docker-ready** — works in containers with the right Chrome flags

### When to use this?

Use this workflow when you need:

- Automated browser tests in a CI/CD pipeline (GitHub Actions, Jenkins, GitLab CI)
- Tests running inside Docker containers
- End-to-end smoke tests that verify real user flows
- A starting point for browser test automation with Taiko

**Example use cases:**
- Verifying login flows work after deployment
- Smoke-testing critical user paths on staging environments
- Checking that dynamic content loads correctly
- Capturing screenshots on test failure for debugging

---

## Quick Start

### Prerequisites

- Node.js 14+ (16 or 18 recommended)
- npm
- For Docker: Docker installed and running

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-getgauge-taiko-headless-browser-testing.git
cd workflow-getgauge-taiko-headless-browser-testing
npm install
```

Taiko automatically downloads a compatible Chromium binary during `npm install`.

### Basic Usage

```bash
# Run all tests
npm test

# Run a single test
node scripts/run-single.js tests/basic-navigation.js

# Run with Docker configuration (CI/CD)
npm run test:docker
```

---

## Project Structure

```
workflow-getgauge-taiko-headless-browser-testing/
├── README.md
├── package.json
├── .gitignore
├── config/
│   ├── default.js              # Default test configuration
│   └── docker.js               # Docker/CI overrides
├── src/
│   ├── helpers/
│   │   ├── browser.js          # Browser open/close/screenshot helpers
│   │   ├── assertions.js       # Assertion utilities (text, title, URL)
│   │   └── config.js           # Config profile loader
│   └── selectors/
│       └── common.js           # Reusable selector patterns
├── tests/
│   ├── basic-navigation.js     # Page navigation and link clicking
│   ├── form-submission.js      # Form fill and submit
│   ├── assertions-demo.js      # Assertion pattern examples
│   └── dynamic-content.js      # Implicit wait for dynamic loading
├── scripts/
│   ├── run-tests.js            # Run all tests with summary
│   └── run-single.js           # Run one test file
├── docker/
│   └── Dockerfile              # Container for CI execution
└── reports/                    # Screenshots saved here on failure
```

**Why this structure?**

Browser test projects need separation between test infrastructure (helpers, configuration) and the tests themselves. The `src/` directory holds reusable utilities so test files stay focused on the scenarios they verify. Configuration is isolated in `config/` so CI systems can switch profiles without changing test code.

---

## Configuration

Configuration profiles live in `config/`. Each profile exports an object consumed by `setConfig()`.

### Profiles

| Profile | File | Purpose |
|---------|------|---------|
| `default` | `config/default.js` | Local development defaults |
| `docker` | `config/docker.js` | Docker and CI/CD environments |

### Key Parameters

| Parameter | Description | Default | Docker |
|-----------|-------------|---------|--------|
| `navigationTimeout` | Max wait (ms) for page navigation | `30000` | `60000` |
| `retryInterval` | Interval (ms) between element search retries | `100` | `100` |
| `retryTimeout` | Max wait (ms) for element searches | `10000` | `20000` |
| `waitForNavigation` | Wait for page load after actions | `true` | `true` |
| `highlightOnAction` | Highlight elements before interaction | `false` | `false` |
| `observe` | Pause between actions for visual debugging | `false` | `false` |

### Environment Variables

These environment variables override code-level settings, useful for CI systems:

| Variable | Description | Example |
|----------|-------------|---------|
| `TAIKO_BROWSER_ARGS` | Chrome launch flags (comma-separated) | `--no-sandbox,--disable-gpu` |
| `TAIKO_BROWSER_PATH` | Path to a custom Chrome/Chromium binary | `/usr/bin/chromium` |
| `TAIKO_SKIP_CHROMIUM_DOWNLOAD` | Skip bundled Chromium download | `true` |
| `TAIKO_NAVIGATION_TIMEOUT` | Override navigation timeout (ms) | `60000` |
| `TAIKO_RETRY_TIMEOUT` | Override element retry timeout (ms) | `20000` |

---

## Detailed Usage

### Step-by-Step: Writing a Test

Every Taiko test follows the same pattern:

```javascript
const { goto, click, text, ... } = require("taiko");
const { launch, shutdown, captureScreenshot } = require("../src/helpers/browser");

(async () => {
  try {
    // 1. Open a headless browser with configuration applied.
    await launch();

    // 2. Navigate to the page under test.
    await goto("https://example.com");

    // 3. Interact with elements using smart selectors.
    await click("Sign In");
    await write("user@example.com", into(textBox("Email")));

    // 4. Assert expected outcomes.
    assert.ok(await text("Welcome").exists());

  } catch (err) {
    // 5. Capture screenshot on failure for debugging.
    await captureScreenshot("my-test");
    process.exitCode = 1;
  } finally {
    // 6. Always close the browser to prevent orphaned processes.
    await shutdown();
  }
})();
```

### Taiko Selector Patterns

Taiko finds elements by what the user sees, not by internal DOM structure:

```javascript
// By visible text
await click("Submit");
await click(link("Home"));
await click(button("Log in"));

// By label or placeholder
await write("hello", into(textBox("Username")));
await write("hello", into(textBox({ placeholder: "Search" })));

// By proximity (relative to other elements)
const { near, below, above, toLeftOf, toRightOf } = require("taiko");
await click(button("Delete"), near(text("Item 1")));
await write("value", into(textBox(below("Label"))));
```

### Assertion Patterns

```javascript
// Implicit: actions throw if the element is not found
await click("Submit");  // fails if no "Submit" element exists

// Explicit: check element existence with retry
await text("Welcome").exists();          // waits up to 10s
await text("Welcome").exists(500, 5000); // custom: 500ms interval, 5s timeout
await text("Error").exists(0, 0);        // immediate check (no wait)

// With Node.js assert
const assert = require("assert").strict;
assert.ok(await text("Success").exists());
assert.ok(!(await text("Error").exists(0, 0)));
```

### Running in Docker

```bash
# Build the container
docker build -t taiko-tests -f docker/Dockerfile .

# Run all tests
docker run --rm -v $(pwd)/reports:/app/reports taiko-tests

# Run a single test
docker run --rm taiko-tests node scripts/run-single.js tests/basic-navigation.js
```

The Dockerfile sets `TAIKO_BROWSER_ARGS` with the Chrome flags required for containers: `--no-sandbox`, `--disable-dev-shm-usage`, `--disable-gpu`.

If Chrome crashes due to shared memory limits, increase the container's shared memory:

```bash
docker run --rm --shm-size=1gb taiko-tests
```

---

## Test Files

| File | What it demonstrates |
|------|---------------------|
| `tests/basic-navigation.js` | Opening pages, clicking links, verifying URLs |
| `tests/form-submission.js` | Filling text fields, submitting forms, checking success messages |
| `tests/assertions-demo.js` | Implicit vs. explicit assertions, negative checks, metadata assertions |
| `tests/dynamic-content.js` | Implicit waiting for dynamically loaded content (no sleep calls) |

---

## References

- [Taiko GitHub Repository](https://github.com/getgauge/taiko)
- [Taiko Documentation](https://docs.taiko.dev)
- [Taiko in Docker Guide](https://docs.taiko.dev/taiko_in_docker)
- [Taiko API Reference](https://docs.taiko.dev/api/reference)
- [Gauge Test Framework](https://gauge.org) (for BDD-style integration)

---

## License

MIT
