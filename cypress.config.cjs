const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // La app debe estar corriendo en el puerto 3000 (npm run dev o npm run dev:cobertura)
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: 8000,
    viewportWidth: 1280,
    viewportHeight: 800,
    setupNodeEvents(on, config) {
      // Junta la cobertura del código instrumentado y genera el reporte al terminar
      require('@cypress/code-coverage/task')(on, config);
      return config;
    },
  },
  video: false,
});
