import { Server } from "./modules/server/server.js";
import { Router } from "./modules/router/Router.js";
import { saveUser } from "./domain/user/user.service.js";
import { User } from "./domain/user/dto/in/User.js";
import { DEFAULT } from "./modules/http/constants/DEFAULT.js";
import { STATUS_CODES } from "./modules/http/constants/status/STATUS-CODES.js";
import { initLogger } from "./log/log.js";

export const userRouter = new Router("/user");
export const userDB = [];
export const logger = initLogger();
userRouter.get("/create", (req, res) => {
  const { userId, password, name } = req.query;
  const user = saveUser(new User(userId, password, name));
  res
    .setVersion(DEFAULT.PROTOCOL_VERSION)
    .setResponseCode(STATUS_CODES.CREATED)
    .setBody(JSON.stringify(user));
});

const app = new Server();
app.static("static");
app.initServer();
app.listen(3000);
