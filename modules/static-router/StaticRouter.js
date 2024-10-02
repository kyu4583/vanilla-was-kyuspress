import fs from "fs/promises";
import path from "path";
import { EXTENSION_FILE_FORMATS } from "../http/constants/CONTENT-TYPES.js";
import projectRoot from "../../config/projectRootPath.js";
import { HTTP_HEADERS } from "../http/constants/HEADERS.js";
import { STATUS_CODES } from "../http/constants/status/STATUS-CODES.js";
import { CONTENT_EXTENTSIONS } from "../http/constants/CONTENT-TYPES.js";

export class StaticRouter {
  constructor() {
    this.path = null;
  }

  setPath(path) {
    if (typeof path === "string") this.path = path;
    else throw new Error(`path argument is not string type`);
  }

  async getResource(request, response) {
    if (this.path === null) throw new Error(`path is not configured`);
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
      response
        .setHeader(
          HTTP_HEADERS.CONTENT_TYPE,
          CONTENT_EXTENTSIONS[request.extension],
        )
        .setResponseCode(STATUS_CODES[200]);

      response.setBody(data);
    } catch (err) {
      console.error(err);
      response.setBody(null);
      throw new Error("failed get Resource");
    }
  }
}
