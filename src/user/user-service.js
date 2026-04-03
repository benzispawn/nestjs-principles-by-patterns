export class UserService {
    constructor(userRepository, logger) {
        this.userRepository = userRepository;
        this.logger = logger;
    }

    getUserProfile(userId) {
        this.logger.log(`Fetching user profile for userId: ${userId}`);
        return this.userRepository.findById(userId);
    }
}