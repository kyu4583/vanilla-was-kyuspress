import {STATUS_CODES} from "../../modules/http/constants/status/STATUS-CODES.js";

export class LoginError extends Error{
  constructor(message = "Invalid email or password"){
    super(message);
    this.customCode = STATUS_CODES[401];
    this.customMessage = message;
  }
}
