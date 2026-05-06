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
exports.UserService = void 0;
const db_1 = require("../config/db");
const Use_1 = require("../models/Use");
class UserService {
    getAllUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            const connection = yield db_1.Database.getConnection();
            const [rows] = yield connection.execute('SELECT * FROM users');
            return rows.map(row => new Use_1.User(row));
        });
    }
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const connection = yield db_1.Database.getConnection();
            const [rows] = yield connection.execute('SELECT * FROM users WHERE id = ?', [id]);
            const users = rows;
            return users.length > 0 ? new Use_1.User(users[0]) : null;
        });
    }
    createUser(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const connection = yield db_1.Database.getConnection();
            const [result] = yield connection.execute('INSERT INTO users (name, email) VALUES (?, ?)', [data.name, data.email]);
            const insertId = result.insertId;
            return new Use_1.User(Object.assign({ id: insertId }, data));
        });
    }
    updateUser(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const connection = yield db_1.Database.getConnection();
            yield connection.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [data.name, data.email, id]);
            return this.getUserById(id);
        });
    }
    deleteUser(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const connection = yield db_1.Database.getConnection();
            const [result] = yield connection.execute('DELETE FROM users WHERE id = ?', [id]);
            return result.affectedRows > 0;
        });
    }
}
exports.UserService = UserService;
