import { logger } from "../../app.js";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  saveUser(user) {
    const savedUser = this.userRepository.save(user);
    logger.info(`User saved: ${savedUser.userId}`);
    return savedUser;
  }
}