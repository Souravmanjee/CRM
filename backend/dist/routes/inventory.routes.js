"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const tenant_middleware_1 = require("../middleware/tenant.middleware");
const inventory_controller_1 = require("../controllers/inventory.controller");
const router = express_1.default.Router();
router.use(auth_middleware_1.requireAuth);
router.use(tenant_middleware_1.requireTenant);
router.route('/')
    .get(inventory_controller_1.getProducts)
    .post(inventory_controller_1.addProduct);
router.route('/:id')
    .put(inventory_controller_1.updateProduct)
    .delete(inventory_controller_1.deleteProduct);
router.route('/:id/stock')
    .patch(inventory_controller_1.updateStock);
exports.default = router;
