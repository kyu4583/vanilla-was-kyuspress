import { HttpResponse } from "../HttpResponse";
import fs from "fs";
import path from "path";
import {STATUS_CODES} from "../../../http/constants/status/STATUS-CODES.js";

export const executeHttpMethod = {
  GET: (destination) => {
    const data = fs.readFileSync(
      path.join(__dirname, "../../static/views", destination),
      "utf-8",
    );
    const response = new HttpResponse();
    response.responseCode = STATUS_CODES[200];
    response.setBody(data);
    return response;
  },
};
