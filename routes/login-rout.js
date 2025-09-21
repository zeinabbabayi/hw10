const express = require("express");
const router = express.Router();

const { join } = require("node:path");

const { getAllUsers } = require("../modules/get-users");

router.get("/auth/login", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../view/login-page.html"));
});

router.get("/auth/login.css", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../public/login.css"));
});

router.get("/login.js", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../javascript/login.js"));
});

router.post("/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const users = await getAllUsers();
    const targetUser = users.find((user) => {
      if (user.username === username && user.password === password) {
        return user;
      }
    });

    if (!targetUser) {
      return res.status(404).json({
        status: "fail",
        message: "user not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        user: {
          username,
          password,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "internal server error, not your fault :)",
    });
  }
});

module.exports = router;
