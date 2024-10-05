import {HttpResponse} from "./HttpResponse.js";
import {HTTP_HEADERS} from "../constants/HEADERS.js";
import {CONTENT_TYPES} from "../constants/CONTENT-TYPES.js";

export function createErrorResponse(errorCode) {
  const response = new HttpResponse();
  response.responseCode = errorCode;
  response.headers[HTTP_HEADERS.CONTENT_TYPE] = CONTENT_TYPES.TEXT_PLAIN;
  return response;
}