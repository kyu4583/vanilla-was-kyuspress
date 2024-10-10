import {logger} from "../../app.js";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  registerUser(user) {
    const savedUser = this.userRepository.save(user);
    logger.info(`User saved: ${savedUser.email}`);
    return savedUser;
  }

  login(email, password) {
    const user = this.userRepository.getByEmail(email);
    if (user && user.password === password) {
      logger.info(`User logged in: ${user.email}`);
      return user;
    }
    return null;
  }

  getUserList() {
    return this.userRepository.getAll();
  }
}
