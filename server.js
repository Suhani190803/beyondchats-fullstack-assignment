const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const articleRoutes = require("./src/routes/articleRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 

app.use(cors({
  origin:"http://localhost:3000",
  credentials: true,
}));

app.use(bodyParser.json());


mongoose.connect("mongodb://127.0.0.1:27017/beyondchats")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


// Routes

app.use("/articles", articleRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));