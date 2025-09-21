const express = require("express");
const router = express.Router();

const { writeFile } = require("node:fs/promises");
const { join } = require("node:path");

const { getAllUsers } = require("../modules/get-users");

router.get("/auth/signup", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../view/signup-page.html"));
});

router.get("/auth/signup.css", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../public/signup.css"));
});

router.get("/signup.js", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../javascript/signup.js"));
});

router.post("/auth/signup", async (req, res) => {
  try {
    const users = await getAllUsers();

    const {
      firstname = null,
      lastname = null,
      username = null,
      password = null,
      gender = null,
    } = req.body;

    const duplicateUsername = users.find((user) => user.username === username);
    if (!!duplicateUsername) {
      return res.status(409).json({
        status: "fail",
        data: {
          message: `username: ${username} is duplicated.`,
        },
      });
    }
    users.push({
      firstname,
      lastname,
      username,
      password,
      gender,
    });

    await writeFile(
      join(__dirname, "../user-data.json"),
      JSON.stringify(users)
    );
    res.status(201).json({
      status: "success",
      data: {
        user: {
          firstname,
          lastname,
          username,
          password,
          gender,
        },
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      status: "error",
      message: "internal server error, not your fault :)",
    });
  }
});

module.exports = router;
