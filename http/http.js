const res = new HttpResponse();
res
  .setVersion("1.1")
  .setResponseCode("200")
  .setBody("Hello, World!")
  .toString();

const reqString = "~~~~";
const req = new HttpRequest(reqString); // 객체화, 유효성 검사
const dest = req.getDestination();
const method = req.getMethod();

export class HttpResponse {

    setVersion(version) {
      this.version = version;
      return this;
    }
  
    setResponseCode(responseCode) {
      this.responseCode = responseCode;
      return this;
    }
  
    setContentType(contentType) {
      this.contentType = contentType;
      return this;
    }
  
    setBody(body) {
      this.body = body;
      this.contentLength = body.length;
      return this;
    }
  
    toString() {
      let response = '';
  
      if (this.version) {
        response += `HTTP/${this.version}`;
      }
  
      if (this.responseCode) {
        response += `${this.responseCode}\r\n`;
      } else {
        response += "200 OK\r\n";
      }
  
      if (this.contentType) {
        response += `Content-Type: ${this.contentType}\r\n`;
      }
  
      if (this.contentLength !== undefined) {
        response += `Content-Length: ${this.contentLength}\r\n`;
      }
  
      response += "\r\n";
  
      if (this.body) {
        response += this.body;
      }
  
      return response;
    }
  }

  export class HttpRequest {
    constructor(reqString) {
      this.rawRequest = reqString;
      this.method = '';
      this.destination = '';
      this.version = '';
      this.headers = {};
      this.body = '';
  
      this.parse();
      this.validate();
    }
  
    parse() {
      const [requestLine, ...rest] = this.rawRequest.split('\r\n');
      const [method, destination, version] = requestLine.split(' ');
  
      this.method = method;
      this.destination = destination;
      this.version = version;
  
      let isBody = false;
      for (const line of rest) {
        if (line === '') {
          isBody = true;
          continue;
        }
  
        if (!isBody) {
          const [key, value] = line.split(': ');
          this.headers[key.toLowerCase()] = value;
        } else {
          this.body += line + '\r\n';
        }
      }
  
      this.body = this.body.trim();
    }
  
    validate() {
      if (!['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'].includes(this.method)) {
        throw new Error('Invalid HTTP method');
      }
  
      if (!this.destination.startsWith('/')) {
        throw new Error('Invalid destination format');
      }
  
      if (!this.version.startsWith('HTTP/')) {
        throw new Error('Invalid HTTP version');
      }
  
      // Additional validations can be added here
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
  }
  
  // Usage example:
  // const reqString = "GET /index.html HTTP/1.1\r\nHost: www.example.com\r\nUser-Agent: Mozilla/5.0\r\n\r\n";
  // const req = new HttpRequest(reqString);
  // const dest = req.getDestination();
  // const method = req.getMethod();
