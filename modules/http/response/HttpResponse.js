import {HTTP_HEADERS} from "../constants/HEADERS.js";

export class HttpResponse {
  constructor() {
    this.version = "1.1";
    this.headers = {};
  }

  setBody(body) {
    this.body = body;
    this.headers[HTTP_HEADERS.CONTENT_LENGTH] = Buffer.byteLength(body, "utf8");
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
