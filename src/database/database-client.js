export class DataBaseClient {
    findUserById(id) {
        return {
            id,
            name: 'John Doe',
            email: 'john.doe@example.com',
        }
    }
}