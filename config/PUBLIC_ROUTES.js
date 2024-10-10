import {HTTP_METHODS} from "../modules/http/constants/METHODS.js";

export const PUBLIC_ROUTES = {
  //TODO: 정적 파일 경로 추가
  "/user/login": [HTTP_METHODS.POST],
  "/user/create": [HTTP_METHODS.POST],
};
