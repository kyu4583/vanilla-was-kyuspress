import { validateHttpRequest } from "./httpRequestValidator.js";
import { parseQueryStringToJSON } from "./queryValidator.js";

export class HttpRequest {
  constructor(reqString) {
    this.rawRequest = reqString;
    this.method = "";
    this.query = {};
    this.destination = "";
    this.extension = null;
    this.version = "";
    this.headers = {};
    this.body = "";
    this.parse();
  }

  parse() {
    if (!validateHttpRequest(this.rawRequest)) {
      throw new Error("Invalid HTTP request");
    }

    const [requestLine, ...rest] = this.rawRequest.split("\r\n");
    const [method, resourcePath, version] = requestLine.split(" ");
    const [destination, queryStr] = resourcePath.split("?");

    this.extension = destination.includes(".")
      ? destination.split(".").pop()
      : null;
    this.query = parseQueryStringToJSON(queryStr);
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
}
