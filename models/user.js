const mongoose =require("mongoose");
const logger = require("../utils/logger");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },
    phone: {
        type: String,
        default: ''
    },
    address: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

userSchema.pre("save", function(next) {
    if (this.isNew) {
        logger.info(`New user created: ${this.email} with role: ${this.role}`);
    }
    next();
});

userSchema.post("save", function(doc) {
    logger.success(`User saved successfully: ${doc.email}`);
});

userSchema.post("remove", function(doc) {
    logger.warn(`User deleted: ${doc.email}`);
});

module.exports = mongoose.model("User", userSchema);