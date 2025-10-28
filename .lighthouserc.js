module.exports = {
  ci: {
    collect: {
      numberOfRuns: 3,
      settings: {
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        // Disable throttling to match local runs more closely
        throttling: {
          rttMs: 0,
          throughputKbps: 0,
          cpuSlowdownMultiplier: 1,
        },
        // Use desktop emulation instead of mobile
        emulatedFormFactor: "desktop",
        // Disable CPU throttling
        throttlingMethod: "provided",
        // Additional settings to improve consistency
        maxWaitForLoad: 30000, // Wait up to 30s for page to load
        disableStorageReset: false, // Clear storage between runs for consistency
        // Skip audits that are often flaky in CI
        skipAudits: [
          "uses-http2", // Often fails in CI due to server configuration
          "redirects-http", // May not apply to all environments
          "deprecations", // Skip deprecation warnings from third-party services
        ],
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.8 }],
        "categories:best-practices": ["warn", { minScore: 0.8 }],
        "categories:seo": ["warn", { minScore: 0.8 }],
        // Ignore deprecated API warnings from third-party services
        deprecations: "off",
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
