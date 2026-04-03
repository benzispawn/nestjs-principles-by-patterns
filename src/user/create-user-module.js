import { UserController } from "./user-controller.js";
import { DataBaseClient } from "../database/database-client.js";
import { Logger } from "../shared/logger.js";
import { UserRepository } from "./user-repository.js";
import { UserService } from "./user-service.js";

export function createUserModule() {
    const databaseClient = new DataBaseClient();
    const logger = new Logger();
    const userRepository = new UserRepository(databaseClient);
    const userService = new UserService(userRepository, logger);
    const userController = new UserController(userService);

    return {
        userController,
        userService,
        userRepository,
    }
}