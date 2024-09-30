import net from "net";
import { createHttpSocketHandler } from "./socket.js";
import { StaticRouter } from "../static-router/StaticRouter.js";
import { RouterMap } from "../router/RouterMap.js";

export class Server {
  constructor() {
    this.server = null;
    this.routerMap = new RouterMap();
    this.staticRouter = new StaticRouter();
    this.socketHandler = createHttpSocketHandler(this);
  }

  defaultServerListeningCallback = (port, ...args) => {
    console.log(`server listening on port ${port}...`);
  };

  initServer() {
    if (this.server === null) {
      this.server = net.createServer(this.socketHandler);
      return this.server;
    } else throw new Error(`Server instance already has server!`);
  }

  listen(
    port,
    callback = this.defaultServerListeningCallback,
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
}
