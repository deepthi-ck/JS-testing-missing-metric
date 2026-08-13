module.exports = {
  env: { node: true, es2018: true, mocha: true },
  extends: ["eslint:recommended", "plugin:sonarjs/recommended-legacy"],
  plugins: ["security", "sonarjs"],
  parserOptions: { ecmaVersion: 2018 },
  rules: {
    "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    complexity: ["warn", 15],
    "sonarjs/cognitive-complexity": ["warn", 15],
    "security/detect-eval-with-expression": "error",
    "security/detect-non-literal-require": "warn",
    "security/detect-unsafe-regex": "warn",
    "security/detect-buffer-noassert": "warn",
    "security/detect-child-process": "warn",
    "security/detect-disable-mustache-escape": "warn",
    "security/detect-new-buffer": "warn",
    "security/detect-no-csrf-before-method-override": "warn",
    "security/detect-non-literal-fs-filename": "warn",
    "security/detect-non-literal-regexp": "warn",
    "security/detect-object-injection": "off",
    "security/detect-possible-timing-attacks": "warn",
    "security/detect-pseudoRandomBytes": "warn"
  }
};
