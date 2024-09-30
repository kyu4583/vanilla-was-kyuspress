import {saveUser} from "./userService.js";
import {User} from "./dto/in/User.js";
import {DEFAULT} from "../../modules/http/constants/DEFAULT.js";
import {STATUS_CODES} from "../../modules/http/constants/status/STATUS-CODES.js";
import {Router} from "../../modules/router/Router.js";

export const userRouter = new Router("/user");

userRouter.get("/create", (req, res) => {
    const { userId, password, name } = req.query;
    const user = saveUser(new User(userId, password, name));
    res
        .setVersion(DEFAULT.PROTOCOL_VERSION)
        .setResponseCode(STATUS_CODES[200])
        .setBody(JSON.stringify(user));
});