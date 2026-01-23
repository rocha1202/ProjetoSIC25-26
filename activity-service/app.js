const express = require("express");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./graphql/schema");
const resolvers = require("./graphql/resolvers");
const getUser = require("./middleware/auth");
const setupSwagger = require("./config/swagger");

async function start() {
  const app = express();

  // Body parser
  app.use(express.json());

  // Swagger (tem de vir depois de criar o app)
  setupSwagger(app);

  // Apollo Server (GraphQL)
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => ({
      user: getUser(req) // JWT user
    })
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  // Health check
  app.get("/", (req, res) => {
    res.json({ service: "Activity Service", status: "running" });
  });

  // Start server
  app.listen(3003, () => {
    console.log("Activity Service running on port 3003");
  });
}

start();
