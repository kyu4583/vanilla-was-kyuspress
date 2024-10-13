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

  executeMiddlewares = async (req, res, finalHandler) => {
    const middlewares = [...this.middlewares, finalHandler];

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

  executeErrorMiddlewares = async (err, req, res) => {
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

  route = async (req, res) => {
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
