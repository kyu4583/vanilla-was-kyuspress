import { HTTP_HEADERS } from "../constants/HEADERS.js";
export class HttpResponse {
  constructor() {
    this.headers = {};
    this.body = null;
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

  setBody(body, format = "utf8") {
    this.body = body;
    this.setHeader(
      HTTP_HEADERS.CONTENT_LENGTH,
      Buffer.byteLength(body, format),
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
