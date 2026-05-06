"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServerFactory = exports.Server = void 0;
class Server {
    constructor(app) {
        this.app = app;
    }
    start() {
        const port = 3000;
        const server = this.app.listen(port);
        server.on('listening', () => {
            console.log(`Server running on http://localhost:${port}`);
        });
        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.error(`Port ${port} is already in use. Stop the process using this port before starting.`);
            }
            else {
                console.error('Server failed to start:', error.message || error);
            }
            process.exit(1);
        });
    }
}
exports.Server = Server;
class ServerFactory {
    static createServer(app) {
        return new Server(app);
    }
}
exports.ServerFactory = ServerFactory;
