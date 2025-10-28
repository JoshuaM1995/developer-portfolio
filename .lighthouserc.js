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
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.8 }],
        "categories:best-practices": ["warn", { minScore: 0.8 }],
        "categories:seo": ["warn", { minScore: 0.8 }],
      },
    },
    upload: {
      target: "lhci",
      serverBaseUrl: "https://lighthouse.mediahaven.cloud",
      token: process.env.LHCI_SERVER_TOKEN,
      githubAppToken: process.env.LHCI_GITHUB_APP_TOKEN,
    },
  },
};
