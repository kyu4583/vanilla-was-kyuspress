import fs from "fs";
import path from "path";
import { EXTENSION_FILE_FORMATS } from "../re-http/constants/CONTENT-TYPES.js";
import { __dirname } from "../../path.js";
import { HTTP_HEADERS } from "../re-http/constants/HEADERS.js";
import { STATUS_CODES } from "../re-http/constants/status/STATUS-CODES.js";
import { CONTENT_EXTENTSIONS } from "../re-http/constants/CONTENT-TYPES.js";

class StaticRouter {
  constructor() {
    this.path = null;
  }

  setPath(path) {
    if (typeof path === "string") this.path = path;
    else throw new Error(`path argument is not string type`);
  }

  getResource(request, response) {
    if (this.path === null) throw new Error(`path is not configured`);
    try {
      let data;
      if (request.extension === "html")
        data = fs.readFileSync(
          path.join(__dirname, this.path, "views", request.destination),
          { encoding: EXTENSION_FILE_FORMATS[request.extension] },
        );
      else
        data = fs.readFileSync(
          path.join(__dirname, this.path, request.destination),
          { encoding: EXTENSION_FILE_FORMATS[request.extension] },
        );
      response
        .setHeader(
          HTTP_HEADERS.CONTENT_TYPE,
          CONTENT_EXTENTSIONS[request.extension],
        )
        .setResponseCode(STATUS_CODES[200]);
      if (
        request.extension === "ico" ||
        request.extension === "jpg" ||
        request.extension === "jpeg"
      )
        response.setBody(data.toString("base64"), null);
      else response.setBody(data);
    } catch (err) {
      console.error(err);
      response.setBody(null);
      throw new Error("failed get Resource");
    }
  }
}

export const staticRouter = new StaticRouter();
