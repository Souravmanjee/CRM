"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const tenant_middleware_1 = require("../middleware/tenant.middleware");
const ledger_controller_1 = require("../controllers/ledger.controller");
const router = express_1.default.Router();
// All ledger routes require authentication AND a specific business
router.use(auth_middleware_1.requireAuth);
router.use(tenant_middleware_1.requireTenant);
router.route('/')
    .get(ledger_controller_1.getCustomers)
    .post(ledger_controller_1.createCustomer);
router.route('/:id')
    .get(ledger_controller_1.getCustomerById)
    .put(ledger_controller_1.updateCustomer)
    .delete(ledger_controller_1.deleteCustomer);
router.route('/:customerId/transactions/:id')
    .put(ledger_controller_1.updateTransaction)
    .delete(ledger_controller_1.deleteTransaction);
router.route('/:id/transactions')
    .post(ledger_controller_1.createTransaction);
exports.default = router;
