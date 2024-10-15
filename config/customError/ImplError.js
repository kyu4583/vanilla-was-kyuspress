import {STATUS_CODES} from "../../modules/http/constants/status/STATUS-CODES.js";

export class ImplError extends Error{
  constructor(className){
    super(`${className}가 구현되지 않았습니다.`);
    this.customCode = STATUS_CODES[501];
    this.customMessage = `${className}가 구현되지 않았습니다.`;
  }
}
