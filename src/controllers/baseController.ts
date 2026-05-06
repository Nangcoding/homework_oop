import { Response } from 'express';

export abstract class BaseController {
    protected async execute<T>(
        res: Response,
        handler: () => Promise<T | undefined>
    ): Promise<void> {
        try {
            const result = await handler();
            if (!res.headersSent && result !== undefined) {
                res.json(result);
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    protected notFound(res: Response, message = 'Resource not found'): void {
        res.status(404).json({ error: message });
    }

    protected badRequest(res: Response, message = 'Bad request'): void {
        res.status(400).json({ error: message });
    }
}
