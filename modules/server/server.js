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

  async route(req) {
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
    const errorMiddlewares = [...this.errorMiddlewares];

    const next = async (err) => {
      if (err) {
        await errorNext(err);
      }
      else if (middlewares.length > 0) {
        const middleware = middlewares.shift();
        try {
          await middleware(req, res, next);
        } catch (e) {
          await errorNext(e);
        }
      }
    };

    const errorNext = async (err) => {
      if (errorMiddlewares.length > 0) {
        const errorMiddleware = errorMiddlewares.shift();
        await errorMiddleware(err, req, res, errorNext);
      }
      else throw err;
    }

    await next();
  }
}
