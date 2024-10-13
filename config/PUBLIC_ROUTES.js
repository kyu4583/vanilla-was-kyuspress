import {HTTP_METHODS} from "../modules/http/constants/METHODS.js";

export const PUBLIC_ROUTES = {
  "/stylesheets/style.css": [HTTP_METHODS.GET],
  "/javascripts/form.js": [HTTP_METHODS.GET],
  "/javascripts/login.js": [HTTP_METHODS.GET],
  "/index.html": [HTTP_METHODS.GET],
  "/favicon.ico": [HTTP_METHODS.GET],
  "/user/login.html": [HTTP_METHODS.GET],
  "/user/form.html": [HTTP_METHODS.GET],
  "/user/login": [HTTP_METHODS.POST],
  "/user/create": [HTTP_METHODS.POST],
};
