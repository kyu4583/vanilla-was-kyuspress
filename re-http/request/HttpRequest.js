export class HttpRequest {
  constructor(reqString) {
    this.rawRequest = reqString;
    this.method = "";
    this.destination = "";
    this.version = "";
    this.headers = {};
    this.body = "";
    this.query = {};
    this.parse();
  }

  parse() {
    const [requestLine, ...rest] = this.rawRequest.split("\r\n");

    const [method, destination, version] = requestLine.split(" ");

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
