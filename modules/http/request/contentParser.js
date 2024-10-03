import { CONTENT_TYPES } from "../constants/CONTENT-TYPES.js";

const contentParsers = {
  [CONTENT_TYPES.URL_ENCODED]: urlEncodedContentParser,
};

function urlEncodedContentParser(req) {
  const body = req.body;
  const decodedBody = decodeURIEncoded(body);
  const pairs = decodedBody.split("&");
  const result = {};
  pairs.reduce((acc, pair) => {
    const [key, value] = pair.split("=");
    acc[key] = value;
    return acc;
  }, result);
  return result;
  
  function decodeURIEncoded(str) {
    return decodeURIComponent(str.replaceAll("+", "%20"));
  }
}

export function parseContent(req) {
  const contentType = req.headers["content-type"];
  if (!contentType) {
    return req.body;
  }
  const parser = contentParsers[contentType];
  if (!parser) {
    return req.body;
  }
  return parser(req);
}