import { Request, Response } from 'express';
import { Work } from '../../models/Work';
import { VehicleLog } from '../../models/VehicleLog';
import { Labour } from '../../models/Labour';
import { Ration } from '../../models/Ration';
import { ExtraExpense } from '../../models/ExtraExpense';
import { Staff } from '../../models/Staff';
import { CashRegister } from '../../models/CashRegister';

export const getDashboardSummary = async (req: Request, res: Response): Promise<void> => {
    try {
        const businessId = (req as any).businessId || req.headers['x-business-id'] as string;

        // Perform parallel aggregations for performance
        const [
            workAgg,
            dieselAgg,
            petrolAgg,
            labourAgg,
            rationAgg,
            extraAgg,
            staffAgg,
            cashRegisterTop
        ] = await Promise.all([
            Work.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalRevenue: { $sum: "$totalBill" }, totalPending: { $sum: "$due" } } }
            ]),
            VehicleLog.aggregate([
                { $match: { businessId, type: 'diesel' } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            VehicleLog.aggregate([
                { $match: { businessId, type: 'petrol' } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Labour.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Ration.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            ExtraExpense.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
            ]),
            Staff.aggregate([
                { $match: { businessId } },
                { $group: { _id: null, totalSalary: { $sum: "$totalSalary" } } }
            ]),
            CashRegister.findOne({ businessId }).sort({ createdAt: -1 })
        ]);

        const extractSum = (agg: any[], key: string) => (agg.length > 0 ? agg[0][key] : 0);

        const TotalWorkRevenue = extractSum(workAgg, 'totalRevenue');
        const TotalPendingAmount = extractSum(workAgg, 'totalPending');
        const TotalDieselExpense = extractSum(dieselAgg as any[], 'totalExpense');
        const TotalPetrolExpense = extractSum(petrolAgg as any[], 'totalExpense');
        const TotalLabourExpense = extractSum(labourAgg as any[], 'totalExpense');
        const TotalRationExpense = extractSum(rationAgg as any[], 'totalExpense');
        const TotalExtraExpense = extractSum(extraAgg as any[], 'totalExpense');
        const TotalStaffSalary = extractSum(staffAgg as any[], 'totalSalary');

        const cashRegNode = cashRegisterTop as any;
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
    } catch (err: any) {
        console.error('Error fetching dashboard summary:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};
