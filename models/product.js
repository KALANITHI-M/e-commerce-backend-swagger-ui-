const mongoose = require("mongoose");
const logger = require("../utils/logger");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['electronics', 'clothing', 'books', 'home', 'sports', 'toys', 'food', 'other']
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

productSchema.pre("save", function(next) {
    if (this.isNew) {
        logger.info(`New product created: ${this.name} - Category: ${this.category}`);
    } else if (this.isModified("stock")) {
        logger.info(`Product stock updated: ${this.name} - New stock: ${this.stock}`);
    }
    next();
});

productSchema.post("save", function(doc) {
    logger.success(`Product saved: ${doc.name}`);
});

productSchema.post("remove", function(doc) {
    logger.warn(`Product deleted: ${doc.name}`);
});

productSchema.post("findOneAndUpdate", function(doc) {
    if (doc) {
        logger.info(`Product updated: ${doc.name}`);
    }
});

module.exports = mongoose.model("Product", productSchema);
