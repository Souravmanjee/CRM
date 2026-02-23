"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./src/app");
const env_1 = require("./src/config/env");
const db_1 = require("./src/config/db");
async function startServer() {
    try {
        // 1. Connect to Database
        await (0, db_1.connectDB)();
        // 2. Start Express App
        const app = new app_1.App().app;
        app.listen(env_1.env.PORT, () => {
            console.log(`🚀 Server started on port ${env_1.env.PORT}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
