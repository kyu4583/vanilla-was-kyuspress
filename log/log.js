import winston, {format} from "winston";
import path from "path";
import projectRoot from "../config/projectRootPath.js";

function initLogger(usage = "dev") {
  const koreanTime = () => new Date().toLocaleString('en-US', {
    timeZone: 'Asia/Seoul',
  });

  const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
      winston.format.timestamp({format: koreanTime}),
      winston.format.json(),
    ),
    transports: [
      new winston.transports.File({
        filename: path.join(projectRoot, `/log/${usage}-error.log`),
        level: "error",
        format: winston.format.combine(
          winston.format.timestamp({format: koreanTime}),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(projectRoot, `/log/${usage}-warn.log`),
        level: "warn",
        format: winston.format.combine(
          winston.format.timestamp({format: koreanTime}),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(projectRoot, `/log/${usage}-info.log`),
        level: "info",
        format: winston.format.combine(
          winston.format.timestamp({format: koreanTime}),
          winston.format.json(),
        ),
      }),
      new winston.transports.File({
        filename: path.join(projectRoot, `/log/${usage}-http.log`),
        level: "http",
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.json(),
        ),
      }),
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.timestamp({format: koreanTime}),
          winston.format.simple(),
        ),
      }),
    ],
  });
  return logger;
}

export {initLogger};
