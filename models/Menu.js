const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  category: {
    type: String,
    required: false,
  },
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  quantityText: {
    type: String,
  },
  needsVerification: {
    type: Boolean,
    default: false,
  },
  unit: {
    type: String,
    required: true,
  },
});

const menuSchema = new mongoose.Schema(
  {
    dishName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: false,
      default: null,
    },

    // Ingredients Array
    ingredients: [ingredientSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Menu", menuSchema);
