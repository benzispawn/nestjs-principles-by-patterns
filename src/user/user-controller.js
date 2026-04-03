import { UserService } from './user-service.js';

export class UserController {
  constructor() {
    this.userService = new UserService();
  }

  handleGetUser(id) {
    return this.userService.getUserProfile(id);
  }
}