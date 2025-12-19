const mongoose = require("mongoose");
const logger = require("../utils/logger");

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
});

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [orderItemSchema],
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    shippingAddress: {
        type: String,
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ['cash', 'card', 'upi', 'netbanking']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

orderSchema.pre("save", function(next) {
    if (this.isNew) {
        logger.info(`New order created: Order ID ${this._id} - Total: ₹${this.totalAmount}`);
    } else if (this.isModified("status")) {
        logger.info(`Order status updated: Order ID ${this._id} - New status: ${this.status}`);
    }
    next();
});

orderSchema.post("save", function(doc) {
    logger.success(`Order saved: Order ID ${doc._id} - Status: ${doc.status}`);
});

orderSchema.post("findOneAndUpdate", function(doc) {
    if (doc) {
        logger.info(`Order updated: Order ID ${doc._id} - Status: ${doc.status}`);
    }
});

module.exports = mongoose.model("Order", orderSchema);
