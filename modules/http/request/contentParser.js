import { CONTENT_TYPES } from "../constants/CONTENT-TYPES.js";

const contentParsers = {
  [CONTENT_TYPES.URL_ENCODED]: urlEncodedContentParser,
};

function urlEncodedContentParser(req) {
  const body = req.body;
  const pairs = body.split("&");
  const result = {};
  pairs.forEach((pair) => {
    const [key, value] = pair.split("=");
    result[key] = value;
  });
  return result;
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