import express from 'express';
import userRoutes from './routes/userRoutes';
import { ServerFactory } from './server/server';

const app = express();

app.use(express.json());
app.use('/api/users', userRoutes);

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
    const server = ServerFactory.createServer(app);
    server.start();
}

export default app;
