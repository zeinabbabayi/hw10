const express = require("express");

const signupRout = require("./routes/signup-rout");
const loginRout = require("./routes/login-rout");
const adminRout = require("./routes/admin-route");

const app = express();
const port = 8000;
const host = "127.0.0.1";

// body parser
app.use(express.json());

//static
app.use("/", signupRout);
app.use("/", loginRout);
app.use("/", adminRout);

app.all("{*splat}", (req, res) => {
  res.status(404).json({
    status: "fail",
    data: {
      message: "not found",
    },
  });
});

app.listen(port, host, () => {
  console.log(`Listening on http://${host}:${port}...`);
});
