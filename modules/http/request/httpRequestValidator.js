import { HTTP_METHODS } from "../constants/METHODS.js";
import { HTTP_VERSIONS } from "../constants/VERSIONS.js";
import { HTTP_HEADERS } from "../constants/HEADERS.js";

export function validateHttpRequest(rawRequest) {
  const lines = rawRequest.split("\r\n");

  // 요청 라인과 헤더가 최소 2줄 이상이어야 함
  if (lines.length < 2) return false;

  // 요청 라인 검증
  if (!validateRequestLine(lines[0])) return false;

  // 헤더 검증
  const { hasHost, contentLength } = validateHeaders(lines.slice(1));
  if (!hasHost) return false;

  // Content-Length가 필요한 경우, 잘 설정되어 있는지 검증
  const method = lines[0].split(" ")[0];
  if (requiresContentLength(method) && !validateContentLength(contentLength, lines)) {
    return false;
  }

  // HTTP 버전 검증
  const version = lines[0].split(" ")[2];
  return validateHttpVersion(version);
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
  let isBody = false;
  let hasHost = false;
  let contentLength = -1;
  const validForm = /^[\w-]+:\s*.+$/;

  for (const line of headerLines) {
    if (line === "") {
      isBody = true;
      continue;
    }

    if (!isBody) {
      if (!validForm.test(line)) return { hasHost: false, contentLength: -1 };
      const [key, value] = line.split(":");
      const trimmedKey = key.trim().toLowerCase();
      const trimmedValue = value.trim();

      switch (trimmedKey) {
        case HTTP_HEADERS.HOST.toLowerCase():
          hasHost = true;
          break;
        case HTTP_HEADERS.CONTENT_LENGTH.toLowerCase():
          contentLength = parseInt(trimmedValue);
          break;
        default:
          break;
      }
    }
  }

  return { hasHost, contentLength };
}

function requiresContentLength(method) {
  const requiringMethods = [HTTP_METHODS.POST, HTTP_METHODS.PUT, HTTP_METHODS.PATCH];
  return requiringMethods.includes(method);
}

function validateContentLength(contentLength, lines) {
  if (contentLength === -1) return false;
  const bodyLength = lines
    .slice(lines.indexOf("") + 1)
    .join("\r\n")
    .trim().length;
  return contentLength === bodyLength;
}

function validateHttpVersion(versionString) {
  const httpVersion = versionString.split("/")[1];
  return HTTP_VERSIONS.includes(parseFloat(httpVersion));
}