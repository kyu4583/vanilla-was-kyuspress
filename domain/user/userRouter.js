import {userService} from "../../config/domainConfig.js";
import {DEFAULT} from "../../modules/http/constants/DEFAULT.js";
import {STATUS_CODES} from "../../modules/http/constants/status/STATUS-CODES.js";
import {Router} from "../../modules/router/Router.js";
import {parseContent} from "../../modules/http/request/contentParser.js";
import {sessionPool} from "../../app.js";

export const userRouter = new Router("/user");

userRouter.post("/create", (req, res) => {
  const {email, password, name} = parseContent(req);
  const user = userService.registerUser({email, password, name});
  res.version = DEFAULT.PROTOCOL_VERSION;
  res.responseCode = STATUS_CODES[200];
  res.setBody(JSON.stringify(
    {
      email: user.email,
      name: user.name
    }
  ));
});

userRouter.post("/login", (req, res) => {
  const {email, password} = parseContent(req);
  const user = userService.login(email, password);
  if (user) {
    res.version = DEFAULT.PROTOCOL_VERSION;
    res.responseCode = STATUS_CODES[200];
    res.setBody(JSON.stringify(
      {
        email: user.email,
        name: user.name,
        authorization: sessionPool.createSession(user),
      }));
  } else {
    const err = new Error();
    err.customCode = STATUS_CODES[401];
    err.customMessage = "Invalid email or password";
    throw err;
  }
});

userRouter.get("/list", (req, res) => {
  const users = userService.getUserList();
  res.version = DEFAULT.PROTOCOL_VERSION;
  res.responseCode = STATUS_CODES[200];
  res.setBody(JSON.stringify(users));
});
