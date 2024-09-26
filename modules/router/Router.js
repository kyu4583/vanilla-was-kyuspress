import { HTTP_METHODS } from "../re-http/constants/METHODS.js";
import pathModule from "path";
import { routerMap } from "./RouterMap.js";
import { STATUS_CODES } from "../re-http/constants/status/STATUS-CODES.js";
import { HTTP_HEADERS } from "../re-http/constants/HEADERS.js";
import { CONTENT_TYPES } from "../re-http/constants/CONTENT-TYPES.js";

export class Router {
  constructor(parentPath) {
    this.parentPath = parentPath;
    this.paths = new Map();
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

  handleRequest(method, path, handler) {
    const fullPath = pathModule.join(this.parentPath, path);
    if (!this.paths.has(path)) this.paths.set(fullPath, new Map());
    const pathMap = this.paths.get(fullPath);
    pathMap.set(method, handler);
    routerMap.set(fullPath, this);
  }

  get(path, handler) {
    this.handleRequest(HTTP_METHODS.GET, path, handler);
  }

  route(req, res) {
    const { method, destination } = req;
    const methodsMap = this.paths.get(destination);

    if (methodsMap && methodsMap.has(method)) {
      const handler = methodsMap.get(method);
      this.executeMiddlewares(req, res, [...this.middlewares], handler);
    } else {
      res
        .setResponseCode(STATUS_CODES.NOT_FOUND)
        .setHeader(HTTP_HEADERS.CONTENT_TYPE, CONTENT_TYPES.TEXT_PLAIN);
    }
  }
}
