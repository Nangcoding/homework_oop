"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const baseController_1 = require("./baseController");
const User_1 = require("../service/User");
class UserController extends baseController_1.BaseController {
    constructor() {
        super(...arguments);
        this.userService = new User_1.UserService();
        this.getAllUsers = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(res, () => __awaiter(this, void 0, void 0, function* () { return this.userService.getAllUsers(); }));
        });
        this.getUserById = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(res, () => __awaiter(this, void 0, void 0, function* () {
                const id = this.parseUserId(req.params.id);
                if (id === null) {
                    this.badRequest(res, 'Invalid user id');
                    return;
                }
                const user = yield this.userService.getUserById(id);
                if (!user) {
                    this.notFound(res, 'User not found');
                    return;
                }
                return user;
            }));
        });
        this.createUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(res, () => __awaiter(this, void 0, void 0, function* () {
                const userData = req.body;
                const user = yield this.userService.createUser(userData);
                res.status(201);
                return user;
            }));
        });
        this.updateUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(res, () => __awaiter(this, void 0, void 0, function* () {
                const id = this.parseUserId(req.params.id);
                if (id === null) {
                    this.badRequest(res, 'Invalid user id');
                    return;
                }
                const userData = req.body;
                const user = yield this.userService.updateUser(id, userData);
                if (!user) {
                    this.notFound(res, 'User not found');
                    return;
                }
                return user;
            }));
        });
        this.deleteUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(res, () => __awaiter(this, void 0, void 0, function* () {
                const id = this.parseUserId(req.params.id);
                if (id === null) {
                    this.badRequest(res, 'Invalid user id');
                    return;
                }
                const deleted = yield this.userService.deleteUser(id);
                if (!deleted) {
                    this.notFound(res, 'User not found');
                    return;
                }
                return { message: 'User deleted successfully' };
            }));
        });
    }
    parseUserId(idParam) {
        if (!idParam || Array.isArray(idParam)) {
            return null;
        }
        const id = Number.parseInt(idParam, 10);
        return Number.isNaN(id) ? null : id;
    }
}
exports.UserController = UserController;
exports.userController = new UserController();
