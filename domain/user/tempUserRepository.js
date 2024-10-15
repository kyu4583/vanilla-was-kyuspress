import {ImplError} from "../../config/customError/ImplError.js";

class UserRepository {
  constructor() {
  }

  save(user) {
    throw new ImplError("UserRepository");
  }

  getByEmail(email) {
    throw new ImplError("UserRepository");
  }

  getAll() {
    throw new ImplError("UserRepository");
  }
}

export class tempUserRepository extends UserRepository {
  constructor() {
    super();
    this.users = [];
  }

  save(user) {
    this.users.push(user);
    return this.users[this.users.length - 1];
  }

  getByEmail(email) {
    return this.users.find((user) => user.email === email);
  }

  getAll() {
    return this.users.map((user) => {
      return { email: user.email, name: user.name };
    });
  }
}
