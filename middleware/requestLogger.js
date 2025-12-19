const logger = require("../utils/logger");

const requestLogger = (req, res, next) => {
    const startTime = Date.now();

    res.on("finish", () => {
        const responseTime = Date.now() - startTime;
        logger.request(req.method, req.originalUrl, res.statusCode, responseTime);
    });

    next();
};

module.exports = requestLogger;
