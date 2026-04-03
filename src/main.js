import { Container } from './container/container.js';
import { LIFECYCLE } from './container/provider-types.js';
import { TOKENS } from './container/tokens.js';

import { Logger } from './shared/logger.js';
import { DataBaseClient } from './database/database-client.js';
import { UserRepository } from './user/user-repository.js';
import { UserService } from './user/user-service.js';
import { UserController } from './user/user-controller.js';

const container = new Container();

container.register({
    token: TOKENS.LOGGER,
    useFactory: () => new Logger(),
    lifecycle: LIFECYCLE.SINGLETON,
});

container.register({
    token: TOKENS.DATABASE_CLIENT,
    useFactory: () => new DataBaseClient(),
    lifecycle: LIFECYCLE.SINGLETON,
});

container.register({
    token: TOKENS.USER_REPOSITORY,
    lifecycle: LIFECYCLE.SINGLETON,
    useFactory: (containerRef) => {
        const databaseClient = containerRef.resolve(TOKENS.DATABASE_CLIENT);
        return new UserRepository(databaseClient);
    }
});

container.register({
    token: TOKENS.USER_SERVICE,
    lifecycle: LIFECYCLE.SINGLETON,
    useFactory: (containerRef) => {
        const userRepository = containerRef.resolve(TOKENS.USER_REPOSITORY);
        const logger = containerRef.resolve(TOKENS.LOGGER);
        return new UserService(userRepository, logger);
    }
});

container.register({
    token: TOKENS.USER_CONTROLLER,
    lifecycle: LIFECYCLE.TRANSIENT,
    useFactory: (containerRef) => {
        const userService = containerRef.resolve(TOKENS.USER_SERVICE);
        return new UserController(userService);
    }
});

const userController = container.resolve(TOKENS.USER_CONTROLLER);
const userController2 = container.resolve(TOKENS.USER_CONTROLLER);
const result = userController.getUser('123');
const result2 = userController2.getUser('456');

console.log('controller1 === controller2', userController === userController2);

console.log(result);