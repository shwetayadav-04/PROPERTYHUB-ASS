const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    propertyType: {
      type: String,
      required: true,
      enum: ["Apartment", "Villa", "Plot", "Commercial"],
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    area: Number,
    bedrooms: Number,
    bathrooms: Number,
    description: String,
    imageUrl: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", propertySchema);