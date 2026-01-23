const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("../swagger-output.json");

module.exports = (app) => {
  app.use("/docs/notification", swaggerUi.serve, swaggerUi.setup(swaggerFile));
};
