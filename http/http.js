import { httpResponseHeaders } from "./httpResponseHeaders";
import { contentExtensions } from "./headers/content-types/contentTypes";
import { executeHttpMethod } from "./methods/methods";
export class HttpResponse {
  constructor() {
    this.headers = {};
  }

  setVersion(version) {
    this.version = version;
    return this;
  }

  setResponseCode(responseCode) {
    this.responseCode = responseCode;
    return this;
  }

  setHeader(key, value) {
    this.headers[key] = value;
    return this;
  }

  setBody(body) {
    this.body = body;
    this.setHeader(
      httpResponseHeaders.CONTENT_LENGTH,
      Buffer.byteLength(body, "utf8"),
    );
    return this;
  }

  toString() {
    let response = "";

    if (this.version) {
      console.log("테스트: 버전: " + this.version);
      response += `HTTP/${this.version} `;
    }

    if (this.responseCode) {
      response += `${this.responseCode}\r\n`;
    } else {
      response += "200 OK\r\n";
    }

    for (const key in this.headers) {
      response += `${key}: ${this.headers[key]}\r\n`;
    }

    response += "\r\n";

    if (this.body) {
      response += this.body;
    }
    console.log(response);
    return response;
  }
}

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

  getDestination() {
    return this.destination;
  }

  getMethod() {
    return this.method;
  }

  getHeaders() {
    return this.headers;
  }

  getBody() {
    return this.body;
  }

  getVersion() {
    return this.version;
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
    console.log(response);
    console.log("test");
    response.setVersion(this.version);
    response.setHeader(httpResponseHeaders.CONTENT_TYPE, this.getContentType());
    // const response = new HttpResponse();
    // response.setVersion(this.version);
    // response.setResponseCode(200);
    // response.setHeader(httpResponseHeaders.CONTENT_TYPE, this.getContentType())
    // response.setBody(data);
    socket.write(response.toString());
    console.log("test30");
    socket.end();
  }
}
