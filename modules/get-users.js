const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

const getAllUsers = async () => {
  const users = await readFile(join(__dirname, "../user-data.json"), "utf-8");

  const usersParse = JSON.parse(users);

  return usersParse;
};

module.exports = { getAllUsers };
