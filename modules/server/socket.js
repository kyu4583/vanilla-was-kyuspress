import {HttpRequest} from "../http/request/HttpRequest.js";
import {HTTP_HEADERS} from "../http/constants/HEADERS.js";
import {STATUS_CODES} from "../http/constants/status/STATUS-CODES.js";
import {createErrorResponse} from "../http/response/errorResponseCreater.js";
import {logger} from "../../app.js";

export function createHttpSocketHandler(server) {

  return function httpSocketHandler(socket) {

    const routerMap = server.routerMap;
    const staticRouter = server.staticRouter;

    socket.on("data", async (data) => {
      const dataStr = data.toString();
      logger.info(`HTTP Request from client: ${socket.remoteAddress}`);
      logger.http('HTTP Request', {request: dataStr});

      const request = new HttpRequest(dataStr);

      const response = await getResponse(request, staticRouter, routerMap);

      handleConnection(request, response, socket);
    });
  }
}

async function getResponse(request, staticRouter, routerMap) {
  if (request.extension) {
    return await staticRouter.getResourceResponse(request);
  }
  else {
    if (routerMap.has(request.destination)) {
      const router = routerMap.get(request.destination);
      return await router.route(request);
    } else {
      logger.warn(`No router found for ${request.destination}`);
      return createErrorResponse(STATUS_CODES[404]);
    }
  }
}

function handleConnection(request, response, socket) {
  const connectionHeader = request.headers[HTTP_HEADERS.CONNECTION.toLowerCase()];
  if (connectionHeader === "keep-alive") {
    response.headers[HTTP_HEADERS.CONNECTION] = "keep-alive";
    socket.write(response.toString());
  } else {
    response.headers[HTTP_HEADERS.CONNECTION] = "close";
    socket.write(response.toString());
    socket.end();
  }
}