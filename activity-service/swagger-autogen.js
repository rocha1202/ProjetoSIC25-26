const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "Activity Service API",
    description: "REST API documentation for the Activity microservice"
  },
  host: "localhost:3003",
  schemes: ["http"],
  securityDefinitions: {
    bearerAuth: {
      type: "apiKey",
      name: "Authorization",
      in: "header",
      description: "Enter: Bearer <token>"
    }
  }
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["./routes/activity.routes.js", "./routes/registration.routes.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);
