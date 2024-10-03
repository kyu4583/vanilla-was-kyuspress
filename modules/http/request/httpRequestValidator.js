import { HTTP_METHODS } from "../constants/METHODS.js";
import { HTTP_VERSIONS } from "../constants/VERSIONS.js";
import { HTTP_HEADERS } from "../constants/HEADERS.js";

export function validateHttpRequest(rawRequest) {
  const { requestLine, headerLines, body } = formatRequest(rawRequest);
  const httpVersion = requestLine.split(" ")[2].split("/")[1];

  if (!validateRequestLine(requestLine)) throw new Error("Invalid request line");
  if (!validateHttpVersion(httpVersion)) throw new Error("Invalid HTTP version");
  if (!validateHeaders(headerLines)) throw new Error("Invalid headers");

  const headers = parseHeaders(headerLines);
  const method = requestLine.split(" ")[0];
  const contentLength = parseInt(headers[HTTP_HEADERS.CONTENT_LENGTH]);

  if (!isHasHostHeader(headers)) throw new Error("Host header is required");
  if (requiresContentLength(method) && !validateContentLength(contentLength, body)) throw new Error("Invalid content length");

  return true;
}

function formatRequest(rawRequest) {
  const lines = rawRequest.split("\r\n");
  const requestLine = lines[0];
  const headerLines = lines.slice(1).slice(0, lines.indexOf("") - 1);
  const body = lines.slice(lines.indexOf("") + 1).join("\r\n");

  return { requestLine, headerLines, body };
}

function validateRequestLine(requestLine) {
  const [method, path, version] = requestLine.split(" ");
  return (
    HTTP_METHODS[method] &&
    path.startsWith("/") &&
    version.startsWith("HTTP/")
  );
}

function validateHeaders(headerLines) {
  const validForm = /^[\w-]+: .+$/;
  headerLines.forEach((line) => {
    if (!validForm.test(line)) return false;
  });
  return true;
}

function parseHeaders(headerLines) {
  return headerLines.reduce((acc, line) => {
    const [key, value] = line.split(":");
    acc[key.toLowerCase()] = value.trim();
    return acc;
  }, {});
}

function isHasHostHeader(headers) {
  return headers[HTTP_HEADERS.HOST]? true : false;
}

function requiresContentLength(method) {
  const requiringMethods = [HTTP_METHODS.POST, HTTP_METHODS.PUT, HTTP_METHODS.PATCH];
  return requiringMethods.includes(method);
}

function validateContentLength(contentLength, body) {
  const actualBodyLength = getByteLength(body);
  return contentLength === actualBodyLength;
}

function getByteLength(str) {
  return new Blob([str]).size;
}

function validateHttpVersion(httpVersion) {
  return HTTP_VERSIONS.includes(parseFloat(httpVersion));
}