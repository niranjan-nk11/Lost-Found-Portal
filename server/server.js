const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/lostfound")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// routes
const itemRoutes = require("./routes/items");
app.use("/api/items", itemRoutes);

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});