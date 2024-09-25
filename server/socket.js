import { HttpRequest } from "../re-http/request/HttpRequest";
import { HttpResponse } from "../re-http/response/HttpResponse";
import { HTTP_HEADERS } from "../re-http/constants/HEADERS";
import { logger } from "../log/log";

export const httpSocketHandler = (socket) => {
  socket.on("data", (data) => {
    const dataStr = data.toString();
    const request = new HttpRequest(dataStr);
    const response = new HttpResponse();
    logger.info(dataStr);
    requestHandle(request, response);
    socket.write(response.toString());
    if (
      request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] !== "keep-alive"
    ) {
      socket.end();
    }
  });
};
