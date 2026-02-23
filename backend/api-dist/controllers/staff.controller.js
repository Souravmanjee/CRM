"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEmployee = exports.updateEmployee = exports.markAttendance = exports.addEmployee = exports.getEmployees = void 0;
const Employee_1 = require("../models/Employee");
const Attendance_1 = require("../models/Attendance");
// @desc    Get all employees
// @route   GET /api/staff
// @access  Private (Requires Tenant)
const getEmployees = async (req, res) => {
    try {
        const employees = await Employee_1.Employee.find({ businessId: req.businessId }).sort({ name: 1 });
        res.status(200).json(employees);
    }
    catch (error) {
        console.error('Error fetching employees:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getEmployees = getEmployees;
// @desc    Add an employee
// @route   POST /api/staff
// @access  Private (Requires Tenant)
const addEmployee = async (req, res) => {
    try {
        const { name, role, phone, salary, joinedDate } = req.body;
        if (!name || salary === undefined) {
            res.status(400).json({ message: 'Name and salary are required' });
            return;
        }
        const employee = await Employee_1.Employee.create({
            businessId: req.businessId,
            name,
            role,
            phone,
            salary,
            joinedDate: joinedDate ? new Date(joinedDate) : new Date(),
        });
        res.status(201).json(employee);
    }
    catch (error) {
        console.error('Error adding employee:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.addEmployee = addEmployee;
// @desc    Mark attendance for an employee
// @route   POST /api/staff/attendance
// @access  Private (Requires Tenant)
const markAttendance = async (req, res) => {
    try {
        const { employeeId, date, status, note } = req.body;
        if (!employeeId || !date || !status) {
            res.status(400).json({ message: 'Employee ID, date, and status are required' });
            return;
        }
        // Ensure time part is stripped for the unique index check
        const attendanceDate = new Date(date);
        attendanceDate.setHours(0, 0, 0, 0);
        // Upsert attendance record for that day
        const attendance = await Attendance_1.Attendance.findOneAndUpdate({
            businessId: req.businessId,
            employeeId,
            date: attendanceDate,
        }, { status, note }, { new: true, upsert: true, runValidators: true });
        res.status(200).json(attendance);
    }
    catch (error) {
        console.error('Error marking attendance:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.markAttendance = markAttendance;
// @desc    Update an employee
// @route   PUT /api/staff/:id
// @access  Private (Requires Tenant)
const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee_1.Employee.findOneAndUpdate({ _id: req.params.id, businessId: req.businessId }, { $set: req.body }, { new: true, runValidators: true });
        if (!employee) {
            res.status(404).json({ message: 'Employee not found' });
            return;
        }
        res.status(200).json(employee);
    }
    catch (error) {
        console.error('Error updating employee:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.updateEmployee = updateEmployee;
// @desc    Delete an employee
// @route   DELETE /api/staff/:id
// @access  Private (Requires Tenant)
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee_1.Employee.findOne({ _id: req.params.id, businessId: req.businessId });
        if (!employee) {
            res.status(404).json({ message: 'Employee not found' });
            return;
        }
        // Delete associated attendance records
        await Attendance_1.Attendance.deleteMany({ employeeId: employee._id });
        await employee.deleteOne();
        res.status(200).json({ message: 'Employee and attendance records removed' });
    }
    catch (error) {
        console.error('Error deleting employee:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.deleteEmployee = deleteEmployee;
