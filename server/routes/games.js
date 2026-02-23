const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const auth = require("../middlewares/auth");
const { Game, Rating, Comment } = require("../models");

const router = express.Router();

const PORT = process.env.PORT || 3000;

router.post("/", auth, function (req, res) {
  const { title, platform, genre, maturity, price, desc, image, userId } = req.body;

  let imageName = "";
  if (image instanceof fs.ReadStream) {
    imageName = new mongoose.Types.ObjectId().toHexString() + ".jpg";
    const imagePath = "./public/images/games/" + imageName;

    fs.writeFileSync(
      path.join(process.cwd(), imagePath),
      fs.readFileSync(image.path)
    );
  } else {
    imageName = "default-img.png";
  }

  const game = new Game({
    title,
    platform,
    genre,
    maturity,
    price,
    desc,
    imageUrl: `${process.env.SERVER_URL || 'http://localhost:' + PORT}/images/games/${imageName}`,
    userId,
  });

  game
    .save()
    .then(() => res.send(game))
    .catch(() => res.status(500).send());
});

router.get("/", function (req, res) {
  if (req.query.platform || req.query.genre || req.query.maturity) {
    const { platform, genre, maturity } = req.query;
    Game.find({ platform, genre, maturity })
      .lean()
      .then((games) => {
        res.send(games);
      })
      .catch(() => res.status(404).send());
  } else {
    Game.find()
      .lean()
      .then((games) => {
        res.send(games);
      })
      .catch(() => res.status(503).send());
  }
});

router.get("/:gameId", function (req, res) {
  const gameId = req.params.gameId;

  Game.findById(gameId)
    .then((game) =>
      res.send({
        title: game.title,
        imageUrl: game.imageUrl,
        platform: game.platform,
        genre: game.genre,
        maturity: game.maturity,
        price: game.price,
        desc: game.desc,
        userId: game.userId,
      })
    )
    .catch(() => res.status(404).send());
});

router.delete("/:gameId", auth, async function (req, res) {
  const gameId = req.params.gameId;

  try {
    const game = await Game.findByIdAndDelete(gameId);
    await Rating.deleteMany({ gameId });
    await Comment.deleteMany({ gameId });
    res.send(game);
  } catch (error) {
    res.status(404).send();
  }
});

module.exports = router;
