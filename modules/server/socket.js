import {HttpRequest} from "../http/request/HttpRequest.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {HTTP_HEADERS} from "../http/constants/HEADERS.js";
import {STATUS_CODES} from "../http/constants/status/STATUS-CODES.js";
import {CONTENT_TYPES} from "../http/constants/CONTENT-TYPES.js";

export function createHttpSocketHandler(server) {

  return function httpSocketHandler(socket) {

    const routerMap = server.routerMap;
    const staticRouter = server.staticRouter;

    socket.on("data", (data) => {
      const dataStr = data.toString();
      console.log(dataStr);
      const request = new HttpRequest(dataStr);
      const response = new HttpResponse().setVersion("1.1");

      if (request.extension) {
        try {
          staticRouter.getResource(request, response);
        } catch {
          console.error("리소스 가져오기 실패");
        }
      }

      if (response.body === null) {
        if (routerMap.has(request.destination)) {
          const router = routerMap.get(request.destination);
          router.route(request, response);
        } else {
          response
            .setResponseCode(STATUS_CODES[404])
            .setHeader(HTTP_HEADERS.CONTENT_TYPE, CONTENT_TYPES.TEXT_PLAIN);
        }
      }

      socket.write(response.toString());

      if (
        request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] === undefined ||
        request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()] !== "keep-alive"
      ) {
        socket.end();
      } else {
        response.setHeader(HTTP_HEADERS.CONNECTION, "keep-alive");
      }
    });
  }
}
