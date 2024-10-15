import fs from "fs/promises";
import path from "path";
import {EXTENSION_FILE_FORMATS} from "../modules/http/constants/CONTENT-TYPES.js";
import projectRoot from "../config/projectRootPath.js";
import {HTTP_HEADERS} from "../modules/http/constants/HEADERS.js";
import {STATUS_CODES} from "../modules/http/constants/status/STATUS-CODES.js";
import {CONTENT_EXTENTSIONS} from "../modules/http/constants/CONTENT-TYPES.js";
import {logger} from "../app.js";

export class StaticRouter {
  constructor(path = "static") {
    this.path = path;
  }

  defineFilePath(req) {
    if (req.extension === "html") {
      return path.join(projectRoot, this.path, "views", req.destination);
    }
    return path.join(projectRoot, this.path, req.destination);
  }

  async getFileData(req) {
    const filePath = this.defineFilePath(req);

    if (await fs.access(filePath).catch(() => false)) {
      const err = new Error();
      err.customMessage = `File not found`;
      err.customCode = STATUS_CODES[404];
      throw err;
    }

    return await fs.readFile(
      filePath,
      {encoding: EXTENSION_FILE_FORMATS[req.extension]},
    );
  }

  middleware = async (req, res, next) => {
    if (req.extension) {
      if (!this.path) {
        throw new Error("StaticRouter path is not set");
      }

      const data = await this.getFileData(req);

      if (data) {
        res.responseCode = STATUS_CODES[200];
        res.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_EXTENTSIONS[req.extension];
        res.setBody(data);
        logger.info(`Serving ${req.destination} to ${req.headers[HTTP_HEADERS.HOST]}`);
      }
      else {
        const err = new Error();
        err.customMessage = "File not found";
        err.customCode = STATUS_CODES[404];
        throw err;
      }
    }
    next();
  }
}
