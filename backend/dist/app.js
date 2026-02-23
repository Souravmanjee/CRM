"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const error_middleware_1 = require("./middleware/error.middleware");
const auth_routes_js_1 = __importDefault(require("./routes/auth.routes.js"));
const business_routes_js_1 = __importDefault(require("./routes/business.routes.js"));
const staff_routes_js_1 = __importDefault(require("./routes/staff.routes.js"));
const dashboard_routes_js_1 = __importDefault(require("./modules/dashboard/dashboard.routes.js"));
const work_routes_js_1 = __importDefault(require("./routes/work.routes.js"));
const vehicle_routes_js_1 = __importDefault(require("./routes/vehicle.routes.js"));
const labour_routes_js_1 = __importDefault(require("./routes/labour.routes.js"));
const ration_routes_js_1 = __importDefault(require("./routes/ration.routes.js"));
const extra_routes_js_1 = __importDefault(require("./routes/extra.routes.js"));
const cashRegister_routes_js_1 = __importDefault(require("./routes/cashRegister.routes.js"));
class App {
    app;
    constructor() {
        this.app = (0, express_1.default)();
        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }
    initializeMiddlewares() {
        this.app.use((0, cors_1.default)());
        this.app.use((0, helmet_1.default)({
            contentSecurityPolicy: false,
            crossOriginResourcePolicy: false,
        }));
        this.app.use((0, morgan_1.default)('dev'));
        this.app.use(express_1.default.json());
        this.app.use(express_1.default.urlencoded({ extended: true }));
    }
    initializeRoutes() {
        this.app.get('/health', (req, res) => {
            res.status(200).json({ status: 'ok', message: 'API is running' });
        });
        this.app.use('/api/auth', auth_routes_js_1.default);
        this.app.use('/api/businesses', business_routes_js_1.default);
        this.app.use('/api/staff', staff_routes_js_1.default);
        this.app.use('/api/dashboard', dashboard_routes_js_1.default);
        this.app.use('/api/work', work_routes_js_1.default);
        this.app.use('/api/vehicles', vehicle_routes_js_1.default);
        this.app.use('/api/labour', labour_routes_js_1.default);
        this.app.use('/api/ration', ration_routes_js_1.default);
        this.app.use('/api/extra', extra_routes_js_1.default);
        this.app.use('/api/cash-register', cashRegister_routes_js_1.default);
    }
    initializeErrorHandling() {
        this.app.use(error_middleware_1.errorHandler);
    }
}
exports.App = App;
const appInstance = new App();
exports.default = appInstance.app;
