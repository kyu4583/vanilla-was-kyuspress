import { HTTP_METHODS } from "../http/constants/METHODS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {createErrorResponse} from "../http/response/errorResponseCreater.js";
import {logger} from "../../app.js";

export class Router {
  constructor(domainPath) {
    this.domainPath = domainPath;
    this.apis = {};
    this.middlewares = [];
    this.errorMiddlewares = [];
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

  async executeMiddlewares(req, res, routerMiddlewares, finalHandler) {
    const appMiddlewares = this.parentMap.app.middlewares;
    const appErrorMiddlewares = this.parentMap.app.errorMiddlewares;

    const middlewares = [...appMiddlewares, ...routerMiddlewares];
    const errorMiddlewares = [...appErrorMiddlewares, ...this.errorMiddlewares];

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
      } else {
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

  handleRequest(method, dest, handler) {
    if (!this.apis[dest]) {
      this.apis[dest] = {};
    }
    this.apis[dest][method] = handler;
  }

  get(path, handler) {
    this.handleRequest(HTTP_METHODS.GET, path, handler);
  }

  post(path, handler) {
    this.handleRequest(HTTP_METHODS.POST, path, handler);
  }

  async route(req) {
    const {method, destination: fullDest} = req;
    const dest = fullDest.replace(this.domainPath, "");

    if (this.apis[dest] && this.apis[dest][method]) {
      const handler = this.apis[dest][method];
      const res = new HttpResponse();
      await this.executeMiddlewares(req, res, [...this.middlewares], handler);
      return res;
    } else {
      logger.warn(`Route not found: ${method} ${fullDest}`, req);
      return createErrorResponse(STATUS_CODES[404]);
    }
  }
}
