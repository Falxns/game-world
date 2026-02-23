require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const formData = require("express-form-data");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const { expressMiddleware } = require("@apollo/server/express4");

const { authRoutes, gamesRoutes } = require("./routes");
const createApolloServer = require("./graphql");
const setupSocketHandlers = require("./socket");

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost/game-world";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

async function startServer() {
  const app = express();
  
  app.use(express.static("public"));
  app.use(cors());

  app.use(formData.parse());
  app.use(formData.format());
  app.use(formData.stream());
  app.use(formData.union());

  app.use(authRoutes);
  app.use("/games", gamesRoutes);

  const apolloServer = await createApolloServer();
  
  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(apolloServer, {
      context: async ({ req }) => ({ req }),
    })
  );

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: CLIENT_URL,
      methods: ["GET", "POST", "DELETE"],
    },
  });

  setupSocketHandlers(io);

  server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
    console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

startServer();
