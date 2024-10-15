import {HTTP_HEADERS} from "../modules/http/constants/HEADERS.js";
import {CONTENT_TYPES} from "../modules/http/constants/CONTENT-TYPES.js";
import {STATUS_CODES} from "../modules/http/constants/status/STATUS-CODES.js";
import {logger} from "../app.js";

export const defaultErrorMiddleware = (err, req, res, errorNext) => {
  if (err.customCode) {
    if (err.customCode >= 500) {
      logger.error("Error Caught", err);
    }
    else {
      logger.warn("Error Caught", err);
    }
    res.responseCode = err.customCode;
    res.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_TYPES.TEXT_PLAIN;
    res.setBody(err.customMessage);
  }
  else {
    logger.error("Error Uncaught", err);
    res.responseCode = STATUS_CODES[500];
    res.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_TYPES.TEXT_PLAIN;
    res.setBody("Internal Server Error");
  }
}
