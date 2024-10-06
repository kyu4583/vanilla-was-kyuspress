import {tempUserRepository} from "../domain/user/tempUserRepository.js";
import {UserService} from "../domain/user/userService.js";

const userRepository = new tempUserRepository();
export const userService = new UserService(userRepository);
