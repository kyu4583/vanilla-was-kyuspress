import net from "net";
import { createHttpSocketHandler } from "./socket.js";
import {logger} from "../../app.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {STATUS_CODES} from "../http/constants/status/STATUS-CODES.js";
import {HTTP_HEADERS} from "../http/constants/HEADERS.js";
import {CONTENT_TYPES} from "../http/constants/CONTENT-TYPES.js";

const defaultServerListeningCallback = (port) => {
  logger.info(`server listening on port ${port}...`);
};

export class Server {
  constructor() {
    this.server = null;
    this.middlewares = [];
    this.errorMiddlewares = [];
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

  use(args) {
    if (typeof args === "function") {
      const middleware = args;
      if (typeof middleware === "function") {
        if (middleware.length === 3) {
          this.middlewares.push(middleware);
        }
        if (middleware.length === 4) {
          this.errorMiddlewares.push(middleware);
        }
      }
    }
    else if (args.middleware) {
      this.use(args.middleware);
    }
    else {
      logger.error("Invalid Middleware", args);
    }
  }

  route = async (req) => {
    const res = new HttpResponse();

    await this.executeMiddlewares(req, res);

    if (!res.responseCode) {
      logger.warn("No Response Set, 404", req);
      res.responseCode = STATUS_CODES[404];
      res.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_TYPES.TEXT_PLAIN;
      res.setBody("Not Found");
    }
    return res;
  }

  async executeMiddlewares(req, res) {
    const middlewares = [...this.middlewares];

    for (let i = 0; i < middlewares.length; i++) {
      const middleware = middlewares[i];
      let hasNext = false;

      const next = async (err) => {
        if (err)
          throw err;
        else
          hasNext = true;
      }

      try {
        await middleware(req, res, next);
      } catch (err) {
        await this.executeErrorMiddlewares(err, req, res);
      }

      if (!hasNext)
        break;
    }
  }

  async executeErrorMiddlewares(err, req, res) {
    const errorMiddlewares = [...this.errorMiddlewares];

    if (errorMiddlewares.length === 0) {
      throw err;
    }

    for (let i = 0; i < errorMiddlewares.length; i++) {
      const errorMiddleware = errorMiddlewares[i];
      let hasNext = false;

      const next = (e) => {
        err = e? e : err;
        hasNext = true;
        if (i >= errorMiddlewares.length - 1)
          throw err;
      }

      try {
        await errorMiddleware(err, req, res, next);
      } catch (e) {
        next(e);
      }

      if (!hasNext)
        break;
    }
  }
}
