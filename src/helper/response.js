import logger from "../utils/logger.js";
import { errorCode } from "./errorCode.js";

export const errorMessage = async (req) => {
    console.log("errorMessage", req);
    logger.info("errorMessage", req);
  const error = {
    code: req.code,
    description: errorCode[`${req.code}`] || "Unknown error",
  };

  return {
    data: { status: false, data: error },
    code: req.code,
  };
};
