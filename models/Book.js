const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
    title : String,
    caption : String,
    image : String,
    rating : Number,
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      //required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('book',bookSchema);