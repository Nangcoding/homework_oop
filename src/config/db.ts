import mysql from 'mysql2/promise';

export class Database {
    private static connection: mysql.Connection | null = null;

    public static async getConnection(): Promise<mysql.Connection> {
        if (!this.connection) {
            try {
                this.connection = await mysql.createConnection({
                    host: 'localhost',
                    user: 'root',
                    password: '', // Add your MySQL password if you set one
                    database: 'user'
                });
                console.log('Connected to MySQL database successfully');
            } catch (error) {
                console.error('Database connection failed:', error);
                throw error;
            }
        }
        return this.connection;
    }
}
