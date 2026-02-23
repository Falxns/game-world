const { Game, User, Rating, Comment } = require("../models");

const resolvers = {
  Query: {
    games: () => Game.find(),
    users: () => User.find(),
  },
  Mutation: {
    deleteGame: async (root, { gameId }) => {
      const game = await Game.findByIdAndDelete(gameId);
      await Rating.deleteMany({ gameId });
      await Comment.deleteMany({ gameId });
      return game;
    },
    deleteUser: async (root, { userId }) => {
      const user = await User.findByIdAndDelete(userId);
      await Rating.deleteMany({ userId });
      await Comment.deleteMany({ userId });
      return user;
    },
  },
};

module.exports = resolvers;
