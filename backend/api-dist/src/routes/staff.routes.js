"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const tenant_middleware_1 = require("../middleware/tenant.middleware");
const staff_controller_1 = require("../controllers/staff.controller");
const router = express_1.default.Router();
router.use(auth_middleware_1.requireAuth);
router.use(tenant_middleware_1.requireTenant);
router.route('/')
    .get(staff_controller_1.getEmployees)
    .post(staff_controller_1.addEmployee);
router.route('/attendance')
    .post(staff_controller_1.markAttendance);
router.route('/:id')
    .put(staff_controller_1.updateEmployee)
    .delete(staff_controller_1.deleteEmployee);
exports.default = router;
