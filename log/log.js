import winston from "winston";

function initLogger(usage = 'dev') {
    const logger = winston.createLogger({
        level: 'info',
        format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json()
        ),
        transports: [
            new winston.transports.File({ 
                filename: `../log/${usage}-error.log`, 
                level: 'error',
                format: winston.format.combine(
                    winston.format.timestamp(),
                    winston.format.json()
                )
            }),
            new winston.transports.File({ 
                filename: `../log/${usage}-warn.log`, 
                level: 'warn',
                format: winston.format.combine(
                    winston.format.timestamp(),
                    winston.format.json()
                )
            }),
            new winston.transports.File({ 
                filename: `../log/${usage}-info.log`, 
                level: 'info',
                format: winston.format.combine(
                    winston.format.timestamp(),
                    winston.format.json()
                )
            }),
            new winston.transports.Console({
                format: winston.format.combine(
                    winston.format.colorize(), 
                    winston.format.timestamp(),
                    winston.format.simple()
                )
            })
        ]
    });
    return logger;
}

export { initLogger };
