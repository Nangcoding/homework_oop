"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userData) {
        const { id, name, email } = userData;
        this.id = id;
        this.name = name;
        this.email = email;
    }
}
exports.User = User;
