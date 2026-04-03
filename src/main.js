import { createUserModule } from "./user/create-user-module.js";

const { userController } = createUserModule();
const result = userController.handleGetUser("123");

console.log(result);