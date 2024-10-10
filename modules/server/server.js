import net from "net";
import { createHttpSocketHandler } from "./socket.js";
import { StaticRouter } from "../static-router/StaticRouter.js";
import { RouterMap } from "../router/RouterMap.js";
import {logger} from "../../app.js";

const defaultServerListeningCallback = (port) => {
  logger.info(`server listening on port ${port}...`);
};

export class Server {
  constructor() {
    this.server = null;
    this.routerMap = new RouterMap();
    this.routerMap.app = this;
    this.middlewares = [];
    this.errorMiddlewares = [];
    this.staticRouter = new StaticRouter();
    this.socketHandler = createHttpSocketHandler(this);
  }

  initServer() {
    if (this.server === null) {
      this.server = net.createServer(this.socketHandler);
      return this.server;
    } else throw new Error(`Server instance already has server!`);
  }

  listen(
    port,
    callback = defaultServerListeningCallback,
    ...callbackArgs
  ) {
    this.server.listen(port, () => {
      callback(port, ...callbackArgs);
    });
  }

  addRouter(router) {
    this.routerMap.addRouter(router);
  }

  setStaticPath(path) {
    this.staticRouter.setPath(path);
  }

  use(middleware) {
    if (typeof middleware === "function") {
      if (middleware.length === 3) {
        this.middlewares.push(middleware);
      }
      if (middleware.length === 4) {
        this.errorMiddlewares.push(middleware);
      }
    }
  }
}
