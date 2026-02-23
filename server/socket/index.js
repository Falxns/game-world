const { Comment, Rating } = require("../models");

function calculateAverageRating(ratings) {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, rating) => acc + rating.value, 0);
  return sum / ratings.length;
}

function setupSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });

    socket.on("message", async (msg) => {
      try {
        switch (msg.type) {
          case "comments": {
            const comments = await Comment.find({ gameId: msg.gameId });
            socket.send({ type: "comments", comments });
            break;
          }

          case "add-comment": {
            const comment = new Comment({
              gameId: msg.gameId,
              userId: msg.userId,
              nickname: msg.nickname,
              text: msg.text,
            });
            await comment.save();
            const comments = await Comment.find({ gameId: msg.gameId });
            socket.send({ type: "comments", comments });
            break;
          }

          case "delete-comment": {
            await Comment.findByIdAndDelete(msg.commentId);
            const comments = await Comment.find({ gameId: msg.gameId });
            socket.send({ type: "comments", comments });
            break;
          }

          case "rating": {
            const ratings = await Rating.find({ gameId: msg.gameId });
            const value = calculateAverageRating(ratings);
            socket.send({ type: "rating", value });
            break;
          }

          case "add-rating": {
            const existingRating = await Rating.findOne({
              gameId: msg.gameId,
              userId: msg.userId,
            });

            if (!existingRating) {
              const rating = new Rating({
                gameId: msg.gameId,
                userId: msg.userId,
                value: msg.value,
              });
              await rating.save();
            } else {
              await Rating.findOneAndUpdate(
                { gameId: msg.gameId, userId: msg.userId },
                { value: msg.value }
              );
            }
            socket.send({ type: "rating", value: msg.value });
            break;
          }

          default:
            break;
        }
      } catch (error) {
        console.error("Socket error:", error);
      }
    });
  });
}

module.exports = setupSocketHandlers;
