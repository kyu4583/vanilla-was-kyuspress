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

  async executeMiddlewares(req, res, middlewares, finalHandler) {
    for (let i = 0; i < middlewares.length; i++) {
      const middleware = middlewares[i];
      let nextCalled = false;

      await middleware(req, res, () => {
        nextCalled = true;
      });

      if (!nextCalled) return;
    }
    await finalHandler(req, res);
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

  async route(req, res) {
    const {method, destination: fullDest} = req;
    const dest = fullDest.replace(this.domainPath, "");

    if (this.apis[dest] && this.apis[dest][method]) {
      const handler = this.apis[dest][method];
      await this.executeMiddlewares(req, res, [...this.middlewares], handler);
    } else {
      res
        .setResponseCode(STATUS_CODES[404])
        .setHeader(HTTP_HEADERS.CONTENT_TYPE, CONTENT_TYPES.TEXT_PLAIN);
    }
  }
}
