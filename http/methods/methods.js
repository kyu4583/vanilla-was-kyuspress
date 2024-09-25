import { HttpResponse } from "../HttpResponse";
import fs from "fs";
import path from "path";

export const executeHttpMethod = {
  GET: (destination) => {
    const data = fs.readFileSync(
      path.join(__dirname, "../../static/views", destination),
      "utf-8",
    );
    const response = new HttpResponse();
    response.setResponseCode(200);
    response.setBody(data);
    return response;
  },
};
