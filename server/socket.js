import { HttpRequest } from "../re-http/request/HttpRequest.js";
import { HttpResponse } from "../re-http/response/HttpResponse.js";
import { HTTP_HEADERS } from "../re-http/constants/HEADERS.js";
import { logger } from "../log/log.js";

export const httpSocketHandler = (socket) => {
  socket.on("data", (data) => {
    const dataStr = data.toString();
    const request = new HttpRequest(dataStr);
    const response = new HttpResponse();
    logger.info(dataStr);
    console.log(request.query.test);
    // requestHandle(request, response);
    // socket.write(response.toString());
    if (
      request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] === undefined ||
      request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] !== "keep-alive"
    ) {
      socket.end();
    }
  });
};
