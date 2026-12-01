// Karma Configuration for Cóndor Food React Jasmine Tests
// Duoc UC - Escuela de Informática y Telecomunicaciones
// Asignatura: DSY1104 - Desarrollo Fullstack II

process.env.CHROME_BIN = process.env.CHROME_BIN || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

module.exports = function(config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [
      { pattern: 'tests/jasmine-karma/*.spec.js', watched: false }
    ],
    preprocessors: {
      'tests/jasmine-karma/*.spec.js': ['esbuild']
    },
    esbuild: {
      target: 'es2020',
      jsx: 'automatic',
      loader: {
        '.js': 'jsx',
        '.jsx': 'jsx'
      }
    },
    reporters: ['progress'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-gpu',
          '--disable-translate',
          '--disable-extensions'
        ]
      }
    },
    singleRun: true,
    concurrency: Infinity
  });
};
