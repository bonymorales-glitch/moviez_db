export default {
  testEnvironment: "node",
  injectGlobals: true, // Enable automatic global variables like 'test' and 'expect'
  transform: {
    "^.+\\.(js|mjs|cjs)$": ["@swc/jest"]
  },
  setupFilesAfterEnv: ["./test/setup.js"] //ejecutar antes de las pruebas
};