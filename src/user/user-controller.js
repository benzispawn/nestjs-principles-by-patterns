export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  handleGetUser(id) {
    return this.userService.getUserProfile(id);
  }
}