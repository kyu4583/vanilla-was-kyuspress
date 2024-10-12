import { HTTP_METHODS } from "../http/constants/METHODS.js";
import {logger} from "../../app.js";

export class Router {
  constructor(domainPath) {
    this.domainPath = domainPath;
    this.apis = {};
    this.middlewares = [];
    this.errorMiddlewares = [];
  }

  get(path, handler) {
    this.handleRequest(HTTP_METHODS.GET, path, handler);
  }

  post(path, handler) {
    this.handleRequest(HTTP_METHODS.POST, path, handler);
  }

  handleRequest(method, dest, handler) {
    if (!this.apis[dest]) {
      this.apis[dest] = {};
    }
    this.apis[dest][method] = handler;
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

  async executeMiddlewares(req, res, finalHandler) {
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
      } else if (finalHandler) {
        try {
          await finalHandler(req, res);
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

  async route(req, res) {
    const {method, destination: fullDest} = req;
    const inDomainDest = fullDest.replace(this.domainPath, "");
    const handler = this.apis[inDomainDest][method];

    await this.executeMiddlewares(req, res, handler);
  }

  middleware = async (req, res, next) => {
    if (!req.extension && req.destination.startsWith(this.domainPath)) {
      await this.route(req, res);
    }
    await next();
  }
}
