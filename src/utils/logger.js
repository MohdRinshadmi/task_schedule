import path, { dirname } from "path";
import { createLogger, format, transports } from "winston";
import 'winston-daily-rotate-file';

const logDirectory = path.join(process.cwd(), 'logs'); // Ensure logs directory exists
const {combine, timestamp, printf} = format; // Define log format
const __dirname = dirname(import.meta.url).replace('file:/', ''); // Adjust for ES modules

const myFormat = printf((info) => { // Custom log format
    let remainingArgs = info[Symbol.for('splat')] || []; // Capture additional arguments
    let structuredMessage; // Structured log message
    let logMessage; // Final log message

    if(info.message && typeof info.message === 'object'){ // If message is an object, stringify it
        structuredMessage = JSON.stringify(info.message, null, 2); // Pretty-print JSON
        logMessage = `${info.timestamp} [${info.level.toUpperCase()}]: ${structuredMessage}`; // Final log message
    } else { // If message is a string, append additional args
        structuredMessage = info.message; // Start with the main message
        if (remainingArgs.length) { // If there are additional args
            structuredMessage += ' ' + remainingArgs.map(arg => { // Append each arg
                if (typeof arg === 'object') { // If arg is an object, stringify it
                    return JSON.stringify(arg, null, 2); // Pretty-print JSON
                } // Else, return as is
                return arg; // Return primitive types as is
            }).join(' '); // Join all args with space
        } // End of additional args handling
        logMessage = `${info.timestamp} [${info.level.toUpperCase()}]: ${structuredMessage}`; // Final log message
    } // End of message formatting
    let color; // Color variable for console output
    switch (info.level) { // Set color based on log level
        case "debug": // Debug level
            color = "\x1b[38;5;244m"; // Gray color
            break; // Break case
        case "info": // Info level
            color = "\x1b[38;5;39m"; // Blue color
            break;
        case "warn": // Warn level
            color = "\x1b[38;5;214m"; // Yellow color
            break;
        case "error": // Error level
            color = "\x1b[38;5;196m"; // Red color
            break;
    } // End of switch

    return `${color} ${info.timestamp} \n ${logMessage}`; // Return colored log message
}) // End of myFormat


const logger = createLogger({ // Create Winston logger
    level: 'debug', // Set minimum log level
    format: combine( // Combine multiple formats
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), // Add timestamp
        myFormat // Use custom format
    ), // End of format
    transports: [ // Define transports
        new transports.DailyRotateFile({ // Daily rotate file transport for error logs
            filename: path.join(logDirectory, 'error-%DATE%.log'), // Log file name pattern
            datePattern: 'YYYY-MM-DD', // Daily rotation
            level: 'error', // Only log errors
            format: combine( // Combine formats
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), // Add timestamp
                myFormat // Use custom format
            ) // End of format
        }), // End of error log transport
        new transports.DailyRotateFile({ // Daily rotate file transport for all logs
            filename: path.join(logDirectory, 'combined-%DATE%.log'), // Log file name pattern
            datePattern: 'YYYY-MM-DD', // Daily rotation
            format: combine(
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), // Add timestamp
                myFormat // Use custom format
            ) // End of format
        }) // End of combined log transport
    ] // End of transports
}); // End of logger creation

// If not in production, log to the console as well

if (process.env.NODE_ENV !== 'production') {
    logger.add(new transports.Console({
        format: combine(
            timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            myFormat
        )
    }));
}

export default logger;