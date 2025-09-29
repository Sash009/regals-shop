const mongoose = require("mongoose");

const productScehma = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required."],
            trim: true,
            maxlength: [100, "Name cannot be longer than 100 characters."],
        },
        description: {
            type: String,
            required: [true, "description is required"],
        },
        price: {
            type: Number,
            required: [true, "prise is required"],
            min: [0, "Price cannot be a negative number."],
        },
        category: {
            type: String,
            required: [true, "category is required"],
            trim: true,
        },
    },
    { timestamps: true }
);

module.exports = productScehma;
