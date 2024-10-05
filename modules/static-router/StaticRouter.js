import fs from "fs/promises";
import path from "path";
import { EXTENSION_FILE_FORMATS } from "../http/constants/CONTENT-TYPES.js";
import projectRoot from "../../config/projectRootPath.js";
import { HTTP_HEADERS } from "../http/constants/HEADERS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import { CONTENT_EXTENTSIONS } from "../http/constants/CONTENT-TYPES.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {createErrorResponse} from "../http/response/errorResponseCreater.js";

export class StaticRouter {
  constructor() {
    this.path = null;
  }

  setPath(path) {
    if (typeof path === "string") this.path = path;
    else throw new Error(`path argument is not string type`);
  }

  async getResourceResponse(request) {
    if (this.path === null) return createErrorResponse(STATUS_CODES[404]);
    try {
      let data;
      if (request.extension === "html")
        data = await fs.readFile(
          path.join(projectRoot, this.path, "views", request.destination),
          { encoding: EXTENSION_FILE_FORMATS[request.extension] },
        );
      else
        data = await fs.readFile(
          path.join(projectRoot, this.path, request.destination),
          { encoding: EXTENSION_FILE_FORMATS[request.extension] },
        );

      const response = new HttpResponse();
      response.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_EXTENTSIONS[request.extension];
      response.responseCode = STATUS_CODES[200]
      response.setBody(data);
      return response;
    } catch (err) {
      console.error(err);
      return createErrorResponse(STATUS_CODES[500]);
    }
  }
}