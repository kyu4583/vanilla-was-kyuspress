import {HttpRequest} from "../http/request/HttpRequest.js";
import {HTTP_HEADERS} from "../http/constants/HEADERS.js";
import {logger} from "../../app.js";


export function createHttpSocketHandler(server) {

  return function httpSocketHandler(socket) {

    const route = server.route.bind(server);

    socket.on("data", async (data) => {
      const dataStr = data.toString();
      logger.http('HTTP Request', {request: dataStr});

      const request = new HttpRequest(dataStr);

      const response = await route(request);

      handleConnection(request, response, socket);
    });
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
