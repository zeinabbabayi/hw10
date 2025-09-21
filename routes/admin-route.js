const express = require("express");
const router = express.Router();

const { writeFile } = require("node:fs/promises");
const { join } = require("node:path");

const { getAllUsers } = require("../modules/get-users");

router.get("/admin/get-all-users", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../user-data.json"));
});

router.get("/admin/panel", (req, res) => {
  res.status(200).sendFile(join(__dirname, "../view/admin-panel.html"));
});

router.get("/admin/get-user/:username", async (req, res) => {
  try {
    const users = await getAllUsers();
    const { username } = req.params;
    const targetUser = users.find((user) => {
      if (user.username === username) {
        return user;
      }
    });

    if (!targetUser) {
      return res.status(404).json({
        status: "fail",
        message: "user not found",
      });
    }

    res.status(200).send(JSON.stringify(targetUser));
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "internal server error, not your fault :)",
    });
  }
});

router.delete("/admin/remove-user/:username", async (req, res) => {
  try {
    const users = await getAllUsers();
    const { username } = req.params;
    const targetUserIndex = users.findIndex(
      (user) => user.username === username
    );

    if (targetUserIndex === -1) {
      return res.status(404).json({
        status: "fail",
        message: "user not found",
      });
    }
    users.splice(targetUserIndex, 1);
    await writeFile(
      join(__dirname, "../user-data.json"),
      JSON.stringify(users)
    );

    res.status(204).json({
      status: "success",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "internal server error, not your fault :)",
    });
  }
});

module.exports = router;
