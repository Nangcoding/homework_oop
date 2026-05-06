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
exports.BaseController = void 0;
class BaseController {
    execute(res, handler) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield handler();
                if (!res.headersSent && result !== undefined) {
                    res.json(result);
                }
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: 'Internal server error' });
            }
        });
    }
    notFound(res, message = 'Resource not found') {
        res.status(404).json({ error: message });
    }
    badRequest(res, message = 'Bad request') {
        res.status(400).json({ error: message });
    }
}
exports.BaseController = BaseController;
