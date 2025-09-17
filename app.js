const express = require("express");
const userRouter = require("./routes/userRoute");
const bodyparser = require("body-parser");
const bookRoutes = require("./routes/bookRoute");

const app = express();


app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true }));

app.use("/api/v1/user",userRouter);
app.use("/api/v1/books",bookRoutes)

module.exports = app;