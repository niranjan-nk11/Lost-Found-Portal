const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  location: String,
  date: String
});

module.exports = mongoose.model("Item", ItemSchema);