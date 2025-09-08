import logger from "../utils/logger.js";
import { errorMessage } from "./response.js";

const errorHandler = (err, req, res, next) => {
    console.log('error handler', err.code); // Log error stack trace for debugging

    if(err.code){
        // logger.info("Handling known error with code:", err);
        console.log('handling error code ', err.code);
        
        errorMessage(err).then((response) => {
            logger.info("Error response:", response);
            res.status(response.code).json(response.data);
        });
    }
    // logger.info("Handling unknown error");
    console.log('error handlerrrrrrr', err);
    
    res.status(500).json({ data: { status: false, data: { code: 9999, description: "Internal server error" } } });
}

export default errorHandler;