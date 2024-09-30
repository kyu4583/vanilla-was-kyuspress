import { userDB } from "../../app.js";

export function saveUser(user) {
  userDB.push(user);
  console.log(userDB);
  return userDB[userDB.length - 1];
}
