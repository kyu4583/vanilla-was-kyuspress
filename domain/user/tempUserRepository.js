class UserRepository {
  constructor() {
  }

  save(user) {
    throw new Error("UserRepository가 구현되지 않았습니다.");
  }

  getByEmail(email) {
    throw new Error("UserRepository가 구현되지 않았습니다.");
  }

  getAll() {
    throw new Error("UserRepository가 구현되지 않았습니다.");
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
