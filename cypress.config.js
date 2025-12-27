const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

//config do banco
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

module.exports = defineConfig({
  e2e: {
    video: true,
    viewportWidth: 1280,
    viewportHeight: 720,
    watchForFileChanges: false,
    specPattern: "cypress/e2e/**/*.feature",
    baseUrl: "https://demowebshop.tricentis.com/",

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      //config do banco
      on("task", {
        queryDb: (query) => {
          return new Promise((resolve, reject) => {
            const dbPath = path.resolve(__dirname, "meubanco.db"); 
            
            const db = new sqlite3.Database(dbPath);

            db.all(query, (err, rows) => {
              if (err) {
                reject(err);
              } else {
                resolve(rows);
              }
              db.close();
            });
          });
        },
      });

      return config;
    },
  },
});