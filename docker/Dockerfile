# Dockerfile for running Taiko headless browser tests in CI/CD.
#
# Build:
#   docker build -t taiko-tests -f docker/Dockerfile .
#
# Run:
#   docker run --rm -v $(pwd)/reports:/app/reports taiko-tests
#
# Run a single test:
#   docker run --rm taiko-tests node scripts/run-single.js tests/basic-navigation.js

FROM node:18-slim

# Install Chromium system dependencies.
# These are required for headless Chrome to run inside a container.
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    fonts-liberation \
    libappindicator3-1 \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libcups2 \
    libdbus-1-3 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libx11-xcb1 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    wget \
    xdg-utils \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy dependency manifest first for better layer caching.
COPY package.json ./

# Install dependencies (includes Taiko's bundled Chromium download).
RUN npm install --production

# Copy the rest of the project.
COPY . .

# Chrome flags required for running inside Docker.
ENV TAIKO_BROWSER_ARGS="--no-sandbox,--disable-dev-shm-usage,--disable-gpu,--disable-setuid-sandbox,--no-first-run,--no-zygote"

# Run all tests by default.
CMD ["node", "scripts/run-tests.js", "--config", "docker"]
