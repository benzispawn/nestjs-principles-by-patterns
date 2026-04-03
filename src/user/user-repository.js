export class UserRepository {
    constructor(databaseClient) {
        this.databaseClient = databaseClient;
    }

    findById(id) {
        return this.databaseClient.findUserById(id);
    }
}