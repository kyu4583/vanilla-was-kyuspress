import { HttpRequest } from "../re-http/request/HttpRequest.js";
import { HttpResponse } from "../re-http/response/HttpResponse.js";
import { HTTP_HEADERS } from "../re-http/constants/HEADERS.js";
import { logger } from "../log/log.js";
import { staticRouter } from "../static-router/StaticRouter.js";

export const httpSocketHandler = (socket) => {
  socket.on("data", (data) => {
    const dataStr = data.toString();
    const request = new HttpRequest(dataStr);
    const response = new HttpResponse().setVersion("1.1");

    if (request.extension) {
      try {
        staticRouter.getResource(request, response);
        socket.write(response.toString());
      } catch {
        logger.error("리소스 가져오기 실패");
      }
    }

    if (response.body === null) {
      router.processRequest(request, response);
    }

    logger.info(dataStr);

    if (
      request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] === undefined ||
      request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] !== "keep-alive"
    ) {
      socket.end();
    } else {
      response.setHeader(HTTP_HEADERS.CONNECTION, "keep-alive");
    }
  });
};
