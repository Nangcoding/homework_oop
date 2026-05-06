import { Request, Response } from 'express';
import { BaseController } from './baseController';
import { UserService } from '../service/User';
import { UserData } from '../models/Use';

export class UserController extends BaseController {
    private readonly userService = new UserService();

    private parseUserId(idParam: string | string[] | undefined): number | null {
        if (!idParam || Array.isArray(idParam)) {
            return null;
        }

        const id = Number.parseInt(idParam, 10);
        return Number.isNaN(id) ? null : id;
    }

    public getAllUsers = async (req: Request, res: Response): Promise<void> => {
        await this.execute(res, async () => this.userService.getAllUsers());
    };

    public getUserById = async (req: Request, res: Response): Promise<void> => {
        await this.execute(res, async () => {
            const id = this.parseUserId(req.params.id);
            if (id === null) {
                this.badRequest(res, 'Invalid user id');
                return;
            }

            const user = await this.userService.getUserById(id);
            if (!user) {
                this.notFound(res, 'User not found');
                return;
            }
            return user;
        });
    };

    public createUser = async (req: Request, res: Response): Promise<void> => {
        await this.execute(res, async () => {
            const userData = req.body as Omit<UserData, 'id'>;
            const user = await this.userService.createUser(userData);
            res.status(201);
            return user;
        });
    };

    public updateUser = async (req: Request, res: Response): Promise<void> => {
        await this.execute(res, async () => {
            const id = this.parseUserId(req.params.id);
            if (id === null) {
                this.badRequest(res, 'Invalid user id');
                return;
            }

            const userData = req.body as Omit<UserData, 'id'>;
            const user = await this.userService.updateUser(id, userData);
            if (!user) {
                this.notFound(res, 'User not found');
                return;
            }
            return user;
        });
    };

    public deleteUser = async (req: Request, res: Response): Promise<void> => {
        await this.execute(res, async () => {
            const id = this.parseUserId(req.params.id);
            if (id === null) {
                this.badRequest(res, 'Invalid user id');
                return;
            }

            const deleted = await this.userService.deleteUser(id);
            if (!deleted) {
                this.notFound(res, 'User not found');
                return;
            }
            return { message: 'User deleted successfully' };
        });
    };
}

export const userController = new UserController();
