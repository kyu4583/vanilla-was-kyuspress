import { HTTP_METHODS } from "../constants/METHODS.js";
import { HTTP_VERSIONS } from "../constants/VERSIONS.js";
import { HTTP_HEADERS } from "../constants/HEADERS.js";

export function validateHttpRequest(rawRequest) {
  const lines = rawRequest.split("\r\n");
  if (lines.length < 2) return false;

  const [method, path, version] = lines[0].split(" ");
  if (
    HTTP_METHODS[method] === undefined ||
    !path.startsWith("/") ||
    !version.startsWith("HTTP/")
  ) {
    return false;
  }

  let isBody = false;
  let hasHost = false;
  let contentLength = -1;
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (line === "") {
      isBody = true;
      continue;
    }

    if (!isBody) {
      if (!/^[\w-]+:\s*.+$/.test(line)) return false;
      const [key, value] = line.toLowerCase().split(":");
      if (key.trim() === HTTP_HEADERS.HOST.toLowerCase()) hasHost = true;
      if (key.trim() === HTTP_HEADERS.CONTENT_LENGTH.toLowerCase())
        contentLength = parseInt(value.trim());
    }
  }

  if (!hasHost) return false;

  if (
    [HTTP_METHODS.POST, HTTP_METHODS.PATCH, HTTP_METHODS.PUT].includes(method)
  ) {
    if (contentLength === -1) return false;
    const actualBodyLength = lines
      .slice(lines.indexOf("") + 1)
      .join("\r\n")
      .trim().length;
    if (contentLength !== actualBodyLength) return false;
  }

  const httpVersion = version.split("/")[1];
  if (!HTTP_VERSIONS[httpVersion]) return false;

  return true;
}
