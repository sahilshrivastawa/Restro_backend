const mongoose = require('mongoose');

const menuitemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ['Starter', 'Main Course', 'Dessert', 'Beverage'],
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String, // Can be a URL to the image
  },
  rating: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model('MenuItem', menuitemSchema);
