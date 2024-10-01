import { HTTP_METHODS } from "../http/constants/METHODS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import { HTTP_HEADERS } from "../http/constants/HEADERS.js";
import { CONTENT_TYPES } from "../http/constants/CONTENT-TYPES.js";

export class Router {
  constructor(domainPath) {
    this.domainPath = domainPath;
    this.apis = {};
    this.middlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  // 그대로 가져온 거
  executeMiddlewares(req, res, middlewares, finalHandler) {
    const next = () => {
      if (middlewares.length === 0) {
        finalHandler(req, res);
        return;
      }
      const middleware = middlewares.shift();
      middleware(req, res, next);
    };
    next();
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

  route(req, res) {
    const { method, destination: fullDest } = req;
    const dest = fullDest.replace(this.domainPath, "");

    if (this.apis[dest] && this.apis[dest][method]) {
      const handler = this.apis[dest][method];
      this.executeMiddlewares(req, res, [...this.middlewares], handler);
    } else {
      res
        .setResponseCode(STATUS_CODES[404])
        .setHeader(HTTP_HEADERS.CONTENT_TYPE, CONTENT_TYPES.TEXT_PLAIN);
    }
  }
}
