"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
// Connect to database completely independently of express listening
(0, db_1.connectDB)().catch(console.dir);
// For local development, bind to PORT
if (process.env.NODE_ENV !== 'production') {
    app_1.default.listen(env_1.env.PORT, () => {
        console.log(`Server is running on port ${env_1.env.PORT}`);
    });
}
// For Vercel Serverless (which expects the Express app to be exported directly)
exports.default = app_1.default;
