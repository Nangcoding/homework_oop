import { db } from "../config/db";

export class User {
    id?: number;
    name: string;
    email:string;

    constructor(name: string, email: string) {
        this.name = name;
        this.email = email;
    }


    static async getAll() {
        const [rows] = await db.query("SELECT * FROM users");
        return rows;
    }
    static async create(user: User) {
        const { name, email } = user; // destructuring

        const [result]: any = await db.query(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email]
        );

        return result;
    }
}