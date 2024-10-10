import { Server } from "./modules/server/server.js";
import { initLogger } from "./log/log.js";
import { userRouter } from "./domain/user/userRouter.js";
import {defaultErrorMiddleware} from "./middleware/defaultErrorMiddleware.js";

export const logger = initLogger("dev");

const server = new Server();
server.setStaticPath("static");
server.addRouter(userRouter);
server.use(defaultErrorMiddleware);
server.initServer();
server.listen(3000);
