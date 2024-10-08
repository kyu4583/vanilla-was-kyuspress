import { HTTP_METHODS } from "../http/constants/METHODS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {createErrorResponse} from "../http/response/errorResponseCreater.js";

export class Router {
  constructor(domainPath) {
    this.domainPath = domainPath;
    this.apis = {};
    this.middlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  async executeMiddlewares(req, res, routerMiddlewares, finalHandler) {
    const appMiddlewares = this.parentMap.app.middlewares;
    const middlewares = [...appMiddlewares, ...routerMiddlewares];

    const next = async () => {
      if (middlewares.length > 0) {
        const middleware = middlewares.shift();
        await middleware(req, res, next);
      } else {
        await finalHandler(req, res);
      }
    };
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
      return createErrorResponse(STATUS_CODES[404]);
    }
  }
}
