const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "../logs");
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

const getTimestamp = () => {
    return new Date().toISOString();
};

const writeLog = (filename, message) => {
    const logFile = path.join(logsDir, filename);
    const logMessage = `[${getTimestamp()}] ${message}\n`;
    fs.appendFileSync(logFile, logMessage);
};

const logger = {
    info: (message) => {
        console.log(`ℹ️  [INFO] [${getTimestamp()}] ${message}`);
        writeLog("info.log", `[INFO] ${message}`);
    },
    error: (message) => {
        console.error(`❌ [ERROR] [${getTimestamp()}] ${message}`);
        writeLog("error.log", `[ERROR] ${message}`);
    },
    warn: (message) => {
        console.warn(`⚠️  [WARN] [${getTimestamp()}] ${message}`);
        writeLog("warn.log", `[WARN] ${message}`);
    },
    success: (message) => {
        console.log(`✅ [SUCCESS] [${getTimestamp()}] ${message}`);
        writeLog("success.log", `[SUCCESS] ${message}`);
    },
    request: (method, url, status, responseTime) => {
        const message = `${method} ${url} - Status: ${status} - ${responseTime}ms`;
        console.log(`🌐 [REQUEST] [${getTimestamp()}] ${message}`);
        writeLog("request.log", `[REQUEST] ${message}`);
    }
};

module.exports = logger;
