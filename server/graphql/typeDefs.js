const gql = String.raw;

const typeDefs = gql`
  type Query {
    games: [Game!]!
    users: [User!]!
  }

  type Mutation {
    deleteGame(gameId: ID!): Game!
    deleteUser(userId: ID!): User!
  }

  type Game {
    id: ID!
    title: String!
    platform: String!
    genre: String!
    maturity: Int!
    price: Int!
    desc: String
  }

  type User {
    id: ID!
    nickname: String!
    email: String!
    isAdmin: Boolean!
  }
`;

module.exports = typeDefs;
