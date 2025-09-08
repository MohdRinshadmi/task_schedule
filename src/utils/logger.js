import path from "path";
import { createLogger, format, transports } from "winston";
import 'winston-daily-rotate-file';

const logDirectory = path.join(process.cwd(), 'logs');

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
    ),
    transports: [
        new transports.DailyRotateFile({
            filename: path.join(logDirectory, 'error-%DATE%.log'),
            datePattern: 'YYYY-MM-DD',
            level: 'error'
        }),
        new transports.DailyRotateFile({
            filename: path.join(logDirectory, 'combined-%DATE%.log'),
            datePattern: 'YYYY-MM-DD'
        })
    ]
});

// if (process.env.NODE_ENV !== 'production') {
//     logger.add(new transports.Console({
//         format: format.combine(
//             format.colorize(),
//             format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
//         )
//     }));
// }

export default logger;