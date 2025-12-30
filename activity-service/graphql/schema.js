const { gql } = require("apollo-server-express");

module.exports = gql`
  type Activity {
    id: ID!
    title: String!
    description: String!
    date: String!
    capacity: Int!
    status: String!
    reviews: [Review]
  }

  type Registration {
    id: ID!
    activityId: ID!
    userId: ID!
  }

  type Review {
    rating: Int
    comment: String
  }

  type Query {
    activities: [Activity]
    activity(id: ID!): Activity
    myRegistrations: [Registration]
  }

  type Mutation {
    createActivity(
      title: String!
      description: String!
      date: String!
      capacity: Int!
    ): Activity

    submitActivity(id: ID!): Activity
    approveActivity(id: ID!): Activity

    registerActivity(activityId: ID!): Registration
    cancelRegistration(id: ID!): Boolean
  }
`;
