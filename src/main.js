import { buildContainer } from "./container/buildContainer.js";
import { TOKENS } from './container/tokens.js';

const container = buildContainer();

const userController = container.resolve(TOKENS.USER_CONTROLLER);
const userController2 = container.resolve(TOKENS.USER_CONTROLLER);
const result = userController.getUser('123');
const result2 = userController2.getUser('456');

console.log('controller1 === controller2', userController === userController2);

console.log(result);