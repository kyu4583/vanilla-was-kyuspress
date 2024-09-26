import net from "net";
import { httpSocketHandler } from "./socket.js";
import { staticRouter } from "../static-router/StaticRouter.js";
export class Server {
  constructor() {
    this.server = null;
    this.socketHandler = httpSocketHandler;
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

  static(path) {
    staticRouter.setPath(path);
  }

  // addRouter(router){
  //   this.routerMap.set(router)
  // }
}
