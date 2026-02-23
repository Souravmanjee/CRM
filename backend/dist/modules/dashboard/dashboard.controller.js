"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardSummary = void 0;
const Work_1 = require("../../models/Work");
const VehicleLog_1 = require("../../models/VehicleLog");
const Labour_1 = require("../../models/Labour");
const Ration_1 = require("../../models/Ration");
const ExtraExpense_1 = require("../../models/ExtraExpense");
const Staff_1 = require("../../models/Staff");
const CashRegister_1 = require("../../models/CashRegister");
const getDashboardSummary = async (req, res) => {
    try {
        const businessId = req.businessId || req.headers['x-business-id'];
        // Perform parallel aggregations for performance
        const [workAgg, dieselAgg, petrolAgg, labourAgg, rationAgg, extraAgg, staffAgg, cashRegisterTop] = await Promise.all([
            Work_1.Work.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalRevenue: { $sum: "$totalBill" }, totalPending: { $sum: "$due" } } }
            ]),
            VehicleLog_1.VehicleLog.aggregate([
                { $match: { businessId, type: 'diesel' } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            VehicleLog_1.VehicleLog.aggregate([
                { $match: { businessId, type: 'petrol' } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Labour_1.Labour.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Ration_1.Ration.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            ExtraExpense_1.ExtraExpense.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Staff_1.Staff.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalSalary: { $sum: "$totalSalary" } } }
            ]),
            CashRegister_1.CashRegister.findOne({ businessId }).sort({ createdAt: -1 })
        ]);
        const extractSum = (agg, key) => (agg.length > 0 ? agg[0][key] : 0);
        const TotalWorkRevenue = extractSum(workAgg, 'totalRevenue');
        const TotalPendingAmount = extractSum(workAgg, 'totalPending');
        const TotalDieselExpense = extractSum(dieselAgg, 'totalExpense');
        const TotalPetrolExpense = extractSum(petrolAgg, 'totalExpense');
        const TotalLabourExpense = extractSum(labourAgg, 'totalExpense');
        const TotalRationExpense = extractSum(rationAgg, 'totalExpense');
        const TotalExtraExpense = extractSum(extraAgg, 'totalExpense');
        const TotalStaffSalary = extractSum(staffAgg, 'totalSalary');
        const cashRegNode = cashRegisterTop;
        const CashBalance = cashRegNode ? cashRegNode.runningBalance : 0;
        const totalExpenses = TotalDieselExpense + TotalPetrolExpense + TotalLabourExpense + TotalRationExpense + TotalExtraExpense + TotalStaffSalary;
        const NetProfitLoss = TotalWorkRevenue - totalExpenses;
        res.status(200).json({
            TotalWorkRevenue,
            TotalPendingAmount,
            TotalDieselExpense,
            TotalPetrolExpense,
            TotalLabourExpense,
            TotalRationExpense,
            TotalExtraExpense,
            TotalStaffSalary,
            CashBalance,
            NetProfitLoss
        });
    }
    catch (err) {
        console.error('Error fetching dashboard summary:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getDashboardSummary = getDashboardSummary;
