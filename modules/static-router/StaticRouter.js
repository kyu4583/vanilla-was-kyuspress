import fs from "fs/promises";
import path from "path";
import { EXTENSION_FILE_FORMATS } from "../http/constants/CONTENT-TYPES.js";
import projectRoot from "../../config/projectRootPath.js";
import { HTTP_HEADERS } from "../http/constants/HEADERS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import { CONTENT_EXTENTSIONS } from "../http/constants/CONTENT-TYPES.js";
import {HttpResponse} from "../http/response/HttpResponse.js";
import {createErrorResponse} from "../http/response/errorResponseCreater.js";
import {logger} from "../../app.js";

export class StaticRouter {
  constructor() {
    this.path = null;
  }

  setPath(path) {
    if (typeof path === "string") this.path = path;
    else throw new Error(`path argument is not string type`);
  }

  defineFilePath(request) {
    if (request.extension === "html") {
      return path.join(projectRoot, this.path, "views", request.destination);
    }
    return path.join(projectRoot, this.path, request.destination);
  }

  async getResourceResponse(request) {
    if (!this.path) {
      logger.error("StaticRouter path is not set");
      return createErrorResponse(STATUS_CODES[500]);
    }
    try {
      const data = await this.getFileData(request);
      return createOKResponse(data, request.extension);
    } catch (err) {
      logger.warn(err.customMessage, err);
      return createErrorResponse(STATUS_CODES[404]);
    }
  }

  async getFileData(request) {
    const filePath = this.defineFilePath(request);
    try {
        return await fs.readFile(
          filePath,
          {encoding: EXTENSION_FILE_FORMATS[request.extension]},
        );
    } catch (err) {
      err.customMessage = `Error reading file`;
      throw err;
    }
  }
}

function createOKResponse(data, extension) {
  const response = new HttpResponse();
  response.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_EXTENTSIONS[extension];
  response.responseCode = STATUS_CODES[200];
  response.setBody(data);
  return response;
}