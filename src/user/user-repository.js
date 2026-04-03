import { DataBaseClient } from '../database/database-client.js';

export class UserRepository {
    constructor() {
        this.databaseClient = new DataBaseClient();
    }

    findById(id) {
        return this.databaseClient.findUserById(id);
    }
}