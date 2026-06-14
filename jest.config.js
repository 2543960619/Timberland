module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'Timberland/js/login_js.js',
    'Timberland/js/gouwuche_js.js',
    'Timberland/js/zhuce_js.js',
  ],
  coverageProvider: 'babel',
};
