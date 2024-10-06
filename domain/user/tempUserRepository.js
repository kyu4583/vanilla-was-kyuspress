export class tempUserRepository {
  constructor() {
    this.users = [];
  }

  save(user) {
    this.users.push(user);
    return this.users[this.users.length - 1];
  }

  getById(id) {
    return this.users.find((user) => user.id === id);
  }
}