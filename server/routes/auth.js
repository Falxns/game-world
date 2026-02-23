const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "change-this-secret-in-production";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "change-this-admin-password";

function generateToken(user) {
  return jwt.sign({ _id: user._id }, JWT_SECRET);
}

router.post("/registration", async function (req, res) {
  const { nickname, email, password, isAdmin, adminPassword } = req.body;

  if (isAdmin === "true" && adminPassword !== ADMIN_PASSWORD) {
    return res.status(403).json({ error: "Invalid admin password" });
  }

  const salt = await bcrypt.genSalt();
  const passwordHash = await bcrypt.hash(password, salt);

  const user = new User({
    nickname,
    email,
    password: passwordHash,
    isAdmin: isAdmin === "true",
  });

  try {
    await user.save();
    const token = generateToken(user);

    res
      .header("Access-Control-Expose-Headers", "x-auth-token")
      .header("x-auth-token", token)
      .json({ _id: user._id, nickname: user.nickname, email: user.email, isAdmin: user.isAdmin });
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
});

router.post("/login", async function (req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const token = generateToken(user);

  res
    .header("Access-Control-Expose-Headers", "x-auth-token")
    .header("x-auth-token", token)
    .json({ _id: user._id, nickname: user.nickname, email: user.email, isAdmin: user.isAdmin });
});

module.exports = router;
