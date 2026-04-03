import { UserController } from "./user/user-controller.js";

const controller = new UserController();
const result = controller.handleGetUser("123");

console.log(result);