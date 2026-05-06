export interface UserData {
    id?: number;
    name: string;
    email: string;
}

export class User {
    public readonly id?: number;
    public readonly name: string;
    public readonly email: string;

    constructor(userData: UserData) {
        const { id, name, email } = userData;
        this.id = id;
        this.name = name;
        this.email = email;
    }
}
