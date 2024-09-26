import { executeHttpMethod } from "./methods/methods.js";
import { httpResponseHeaders } from "./httpResponseHeaders.js";
import { contentExtensions } from "./headers/content-types/contentTypes.js";
export class HttpRequest {
  constructor(reqString) {
    this.rawRequest = reqString;
    this.method = "";
    this.destination = "";
    this.version = "";
    this.headers = {};
    this.body = "";

    this.parse();
  }

  parse() {
    const [requestLine, ...rest] = this.rawRequest.split("\r\n");

    const [method, destination, version] = requestLine.split(" ");

    this.method = method;
    this.destination = destination;
    this.version = version.split("/")[1].trim();

    let isBody = false;

    for (const line of rest) {
      if (line === "") {
        isBody = true;
        continue;
      }

      if (!isBody) {
        const [key, value] = line.split(":").map((x) => x.trim());
        this.headers[key.toLowerCase()] = value;
      } else {
        this.body += line + "\r\n";
      }
    }

    this.body = this.body.trim();
  }

  isRequestForStatic() {
    return this.destination.includes(".");
  }

  getContentType() {
    if (this.isRequestForStatic) {
      const extension = this.destination.split(".").pop();
      return contentExtensions[extension];
    }
    return null;
  }

  processMethod(socket) {
    const response = executeHttpMethod[this.method](this.destination);
    response
      .setVersion(this.version)
      .setHeader(httpResponseHeaders.CONTENT_TYPE, this.getContentType());
    socket.write(response.toString());
  }
}
