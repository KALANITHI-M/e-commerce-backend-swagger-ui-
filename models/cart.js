const mongoose = require("mongoose");
const logger = require("../utils/logger");

const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    }
});

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [cartItemSchema],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

cartSchema.pre("save", function(next) {
    this.updatedAt = Date.now();
    logger.info(`Cart updated for user: ${this.user} - Items: ${this.items.length}`);
    next();
});

cartSchema.post("save", function(doc) {
    logger.success(`Cart saved for user: ${doc.user}`);
});

module.exports = mongoose.model("Cart", cartSchema);
