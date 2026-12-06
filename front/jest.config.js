module.exports = {
  preset: 'jest-preset-angular',
  roots: ['<rootDir>/src/'],
  testMatch: ['**/+(*.)+(spec).+(ts|js)'],
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  collectCoverage: true,
  coverageReporters: ['html', 'text'],
  // les tests échouent si moins de 80 % des instructions ou des lignes sont couvertes
  coverageThreshold: {
    global: {
      statements: 80,
      lines: 80,
    },
  },
};
