export const CONTENT_TYPES = Object.freeze({
  TEXT_PLAIN: "text/plain",
  TEXT_HTML: "text/html",
  TEXT_CSS: "text/css",
  TEXT_JAVASCRIPT: "text/javascript",
  IMAGE_ICO: "image/x-icon",
  IMAGE_PNG: "image/png",
  IMAGE_JPG: "image/jpeg",
  URL_ENCODED: "application/x-www-form-urlencoded",
});

export const CONTENT_EXTENTSIONS = Object.freeze({
  html: CONTENT_TYPES.TEXT_HTML,
  png: CONTENT_TYPES.IMAGE_PNG,
  jpg: CONTENT_TYPES.IMAGE_JPG,
  jpeg: CONTENT_TYPES.IMAGE_JPG,
  ico: CONTENT_TYPES.IMAGE_ICO,
  js: CONTENT_TYPES.TEXT_JAVASCRIPT,
  css: CONTENT_TYPES.TEXT_CSS,
});

const FORMATS = Object.freeze({
  UTF_8: "utf-8",
});

export const EXTENSION_FILE_FORMATS = Object.freeze({
  html: FORMATS.UTF_8,
  png: null,
  jpg: null,
  jpeg: null,
  ico: null,
  js: FORMATS.UTF_8,
  css: FORMATS.UTF_8,
});
