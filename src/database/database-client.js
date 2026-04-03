export class DataBaseClient {
    constructor() {
        this.connectionName = 'default-db-connection';
    }

    findUserById(id) {
        return {
            id,
            name: 'John Doe',
            email: 'john.doe@example.com',
            source: this.connectionName
        }
    }
}