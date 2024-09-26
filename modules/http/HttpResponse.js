import { httpResponseHeaders } from "./httpResponseHeaders.js";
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
    return response;
  }
}
