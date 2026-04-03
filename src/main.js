import { UserController } from "./user/user-controller.js";
import { DataBaseClient } from "./database/database-client.js";
import { Logger } from "./shared/logger.js";
import { UserRepository } from "./user/user-repository.js";
import { UserService } from "./user/user-service.js";

const databaseClient = new DataBaseClient();
const logger = new Logger();
const userRepository = new UserRepository(databaseClient);
const userService = new UserService(userRepository, logger);
const userController = new UserController(userService);


const result = userController.handleGetUser("123");

console.log(result);