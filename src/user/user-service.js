import { UserRepository } from './user-repository.js';
import { Logger } from '../shared/logger.js';

export class UserService {
    constructor() {
        this.userRepository = new UserRepository();
        this.logger = new Logger();
    }

    getUserProfile(userId) {
        this.logger.log(`Fetching user profile for userId: ${userId}`);
        return this.userRepository.findById(userId);
    }
}