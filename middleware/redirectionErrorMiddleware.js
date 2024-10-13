import {STATUS_CODES} from "../modules/http/constants/status/STATUS-CODES.js";

export const redirectionErrorMiddleware = (err, req, res, next) => {
  if (err.customCode === STATUS_CODES[302]) {
    if (err.customMessage === "Unauthorized" || err.customMessage === "Session Expired") {
      redirectLogin(err, req, res, next);
    }
  }
  next(err);
}

function redirectLogin(err, req, res, next) {
  res.responseCode = STATUS_CODES[302];
  res.headers["Location"] = "/user/login.html";
  res.setBody(err.customMessage);
}
