// 1번째 저희가 쓰고 있는 Request 객체로 덮어씌우기

// /test 상위 엔드
// /api

//test/api

// /test
// /test/api

// app.use('test', testRouter);

// localhost:3000/test/api;
// app.use('/test', restRouter);

// Router.get('/api')

// const router = new Router();

// router.get('/test/api');
// router.get('/test/wsk');l

// export class Router {
//     constructor() {
//       this.paths = new Map();
//       this.middlewares = [];
//     }

//     use(middleware) {
//       this.middlewares.push(middleware);
//     }

//     handleRequest(method, path, handler) {
//       if (!this.paths.has(path)) {
//         this.paths.set(path, new Map());
//       }
//       const methodsMap = this.paths.get(path);
//       methodsMap.set(method, handler);
//     }

//     get(path, handler) {
//       this.handleRequest('GET', path, handler);
//     }

// executeMiddlewares(req, res, middlewares, finalHandler) {
//   const next = () => {
//     if (middlewares.length === 0) {
//       finalHandler(req, res);
//       return;
//     }
//     const middleware = middlewares.shift();
//     middleware(req, res, next);
//   };
//   next();
// }

//     route(req, res) {
//       const { method, destination } = req;
//       const methodsMap = this.paths.get(destination);

//       if (methodsMap && methodsMap.has(method)) {
//         const handler = methodsMap.get(method);
// this.executeMiddlewares(req, res, [...this.middlewares], handler);
//       } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('Not Found');
//       }
//     }
//   }

import { HTTP_METHODS } from "../re-http/constants/METHODS";
import pathModule from "path";
import { RouterMap } from "./RouterMap.js";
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
    this.paths.get(path).set(method, handler);
    RouterMap.set(fullPath, this);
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
