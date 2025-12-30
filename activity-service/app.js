const express = require("express");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./graphql/schema");
const resolvers = require("./graphql/resolvers");
const getUser = require("./middleware/auth");

async function start() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => ({
      user: getUser(req)
    })
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(3003, () =>
    console.log("Activity Service running on port 3003")
  );
}

start();
