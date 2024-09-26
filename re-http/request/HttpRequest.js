import { parseQueryStringToJSON } from "./queryValidator.js";
export class HttpRequest {
  constructor(reqString) {
    this.rawRequest = reqString;
    this.method = "";
    this.query = {};
    this.destination = "";
    this.version = "";
    this.headers = {};
    this.body = "";
    this.parse();
  }

  parse() {
    const [requestLine, ...rest] = this.rawRequest.split("\r\n");

    const [method, resourcePath, version] = requestLine.split(" ");

    const [destination, queryStr] = resourcePath.split("?");

    this.query = parseQueryStringToJSON(queryStr);

    this.method = method;
    this.destination = destination;
    this.version = version.split("/")[1].trim();

    this.hasBody = false;

    for (const line of rest) {
      if (line === "") {
        this.hasBody = true;
        continue;
      }

      if (!this.hasBody) {
        const [key, value] = line.split(":").map((x) => x.trim());
        this.headers[key.toLowerCase()] = value;
      } else {
        this.body += line + "\r\n";
      }
    }
    this.body = this.body.trim();
  }
}

// // 테스트용 예시
// try {
//   const queryStr = "test=123&example=456&hello=world";
//   const parsedQuery = parseQueryStringToJSON(queryStr);
//   console.log(parsedQuery);
// } catch (error) {
//   console.error(error.message);
// }
