const Joi = require("joi");

const validateRegistration = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(2).max(50).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).max(100).required(),
        role: Joi.string().valid("customer", "admin"),
        phone: Joi.string().pattern(/^[0-9]{10}$/).allow(""),
        address: Joi.string().max(200).allow("")
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateLogin = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateProduct = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(2).max(100).required(),
        description: Joi.string().min(10).max(500).required(),
        price: Joi.number().positive().required(),
        category: Joi.string().valid("electronics", "clothing", "books", "home", "sports", "toys", "food", "other").required(),
        stock: Joi.number().integer().min(0).required(),
        image: Joi.string().uri().allow("")
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

const validateOrder = (req, res, next) => {
    const schema = Joi.object({
        shippingAddress: Joi.string().min(10).max(200).required(),
        paymentMethod: Joi.string().valid("cash", "card", "upi", "netbanking").required()
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

module.exports = {
    validateRegistration,
    validateLogin,
    validateProduct,
    validateOrder
};
