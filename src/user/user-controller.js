export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  getUser(id) {
    return this.userService.getUserProfile(id);
  }
}