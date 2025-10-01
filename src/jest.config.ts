import nextJest from "next/jest";
const createJestConfig = nextJest({
  dir: "./",
});
/** @type {import('jest').Config} */
const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"], // Ensure the setup file is properly referenced
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // Handle module imports
    "^.+\\.module\\.(css|sass|scss)$": "identity-obj-proxy", // Mock CSS Modules
    "^.+\.(css|sass|scss)$": "<rootDir>/__mocks__/styleMock.js", // Mock global styles
    "^.+\\.(png|jpg|jpeg|gif|webp|svg|ico|bmp|tiff)$":
      "<rootDir>/__mocks__/fileMock.js", // Mock assets
  },
  testEnvironment: "jest-environment-jsdom", // Use jsdom for browser-like testing
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest", // Support TypeScript files
  },
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/"], // Ignore these directories
  collectCoverage: true, // Collect test coverage
  collectCoverageFrom: [
    "src/**/*.{js,jsx,ts,tsx}", // Include source files
    "!src/**/*.d.ts", // Exclude type declaration files
    "!src/**/index.ts", // Exclude barrel files
  ],
  coverageDirectory: "<rootDir>/coverage", // Output directory for coverage reports
};
export default createJestConfig(customJestConfig);
