import { Server } from "./modules/server/server.js";
import { initLogger } from "./log/log.js";
import { userRouter } from "./domain/user/userRouter.js";

export const userDB = [];
export const logger = initLogger();

const server = new Server();
server.setStaticPath("static");
server.addRouter(userRouter);
server.initServer();
server.listen(3000);
