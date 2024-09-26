import winston from "winston";
import path from "path";
import { __filename, __dirname } from "../../path.js";

function initLogger(usage = "dev") {
  const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json(),
    ),
    transports: [
      new winston.transports.File({
        filename: path.join(__dirname, `../log/${usage}-error.log`),
        level: "error",
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(__dirname, `../log/${usage}-warn.log`),
        level: "warn",
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(__dirname, `../log/${usage}-info.log`),
        level: "info",
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(__dirname, `../log/${usage}-http.log`),
        level: "http",
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.json(),
        ),
      }),
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.timestamp(),
          winston.format.simple(),
        ),
      }),
    ],
  });
  return logger;
}

const logger = initLogger();
export { logger, initLogger };
