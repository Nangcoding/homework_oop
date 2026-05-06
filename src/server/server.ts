export class Server {
    constructor(private app: any) { }

    start(): void {
        const port = 3000;
        const server = this.app.listen(port);

        server.on('listening', () => {
            console.log(`Server running on http://localhost:${port}`);
        });

        server.on('error', (error: NodeJS.ErrnoException) => {
            if (error.code === 'EADDRINUSE') {
                console.error(`Port ${port} is already in use. Stop the process using this port before starting.`);
            } else {
                console.error('Server failed to start:', error.message || error);
            }
            process.exit(1);
        });
    }
}

export class ServerFactory {
    static createServer(app: any): Server {
        return new Server(app);
    }
}