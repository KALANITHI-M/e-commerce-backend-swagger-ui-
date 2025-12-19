const logger = require("../utils/logger");

const errorLogger = (err, req, res, next) => {
    logger.error(`${err.message} - ${req.method} ${req.originalUrl}`);
    
    res.status(err.status || 500).json({
        message: err.message || "Internal server error",
        error: process.env.NODE_ENV === "development" ? err.stack : {}
    });
};

module.exports = errorLogger;
