import { Server } from "./modules/server/server.js";
import { initLogger } from "./log/log.js";
import { userRouter } from "./domain/user/userRouter.js";
import {SessionPool} from "./middleware/session.js";
import {defaultErrorMiddleware} from "./middleware/defaultErrorMiddleware.js";
import {redirectionErrorMiddleware} from "./middleware/redirectionErrorMiddleware.js";
import {StaticRouter} from "./modules/static-router/StaticRouter.js";

export const logger = initLogger("dev");

const server = new Server();

export const sessionPool = new SessionPool();

server.use(sessionPool);
server.use(new StaticRouter("static"));
server.use(userRouter);
server.use(redirectionErrorMiddleware);
server.use(defaultErrorMiddleware);

server.initServer();
server.listen(3000);
