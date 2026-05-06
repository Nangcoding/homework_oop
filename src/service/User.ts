import { Database } from '../config/db';
import { User, UserData } from '../models/Use';

export class UserService {
    public async getAllUsers(): Promise<User[]> {
        const connection = await Database.getConnection();
        const [rows] = await connection.execute('SELECT * FROM users');
        return (rows as UserData[]).map(row => new User(row));
    }

    public async getUserById(id: number): Promise<User | null> {
        const connection = await Database.getConnection();
        const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [id]);
        const users = rows as UserData[];
        return users.length > 0 ? new User(users[0]) : null;
    }

    public async createUser(data: Omit<UserData, 'id'>): Promise<User> {
        const connection = await Database.getConnection();
        const [result] = await connection.execute(
            'INSERT INTO users (name, email) VALUES (?, ?)',
            [data.name, data.email]
        );
        const insertId = (result as any).insertId;
        return new User({ id: insertId, ...data });
    }

    public async updateUser(id: number, data: Omit<UserData, 'id'>): Promise<User | null> {
        const connection = await Database.getConnection();
        await connection.execute(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [data.name, data.email, id]
        );
        return this.getUserById(id);
    }

    public async deleteUser(id: number): Promise<boolean> {
        const connection = await Database.getConnection();
        const [result] = await connection.execute('DELETE FROM users WHERE id = ?', [id]);
        return (result as any).affectedRows > 0;
    }
}
