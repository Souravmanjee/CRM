"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = __importDefault(require("../src/app.js"));
const db_js_1 = require("../src/config/db.js");
const env_js_1 = require("../src/config/env.js");
// Connect to database completely independently of express listening
(0, db_js_1.connectDB)().catch(console.dir);
// For local development, bind to PORT
if (process.env.NODE_ENV !== 'production') {
    app_js_1.default.listen(env_js_1.env.PORT, () => {
        console.log(`Server is running on port ${env_js_1.env.PORT}`);
    });
}
// For Vercel Serverless (which expects the Express app to be exported directly)
exports.default = app_js_1.default;
