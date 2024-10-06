export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  saveUser(user) {
    return this.userRepository.save(user);
  }
}