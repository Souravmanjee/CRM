"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const tenant_middleware_1 = require("../middleware/tenant.middleware");
const expense_controller_1 = require("../controllers/expense.controller");
const router = express_1.default.Router();
router.use(auth_middleware_1.requireAuth);
router.use(tenant_middleware_1.requireTenant);
router.route('/')
    .get(expense_controller_1.getExpenses)
    .post(expense_controller_1.addExpense);
router.route('/:id')
    .put(expense_controller_1.updateExpense)
    .delete(expense_controller_1.deleteExpense);
exports.default = router;
