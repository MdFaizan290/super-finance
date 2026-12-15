const Expense = require("../models/expense");

const getAllExpense = async (req, res) => {
    try {
        const allExp = await Expense.find({ userId: req.user._id });
        res.status(200).json(allExp);
    } catch (err) {
        res.status(500).json({ message: err });
    }
}

const addExpense = async (req, res) => {
    try {
        const { title, expenseAmt } = req.body;
        const exp = await Expense.create({
            userId: req.user._id,
            title,
            expenseAmt
        });
        res.status(201).json(exp);
    } catch (err) {
        res.status(500).json({ message: err });
    }
}

const editExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, expenseAmt } = req.body;
        const newExp = await Expense.findOneAndUpdate(
            {
                _id: id,
                userId: req.user._id
            },
            {
                title,
                expenseAmt
            },
            {
                runValidators: true,
                new: true
            }
        );
        if (!newExp) {
            return res.status(404).json({ message: "Expense Not Found" });
        }
        res.status(201).json(newExp);
    } catch (err) {
        res.status(500).json({ message: err });
    }
}

const dltExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const dltExp = await Expense.findOneAndDelete({ _id: id, userId: req.user._id });
        if (!dltExp) {
            return res.status(404).json({ message: "Expense Not Found" });
        }

        res.status(200).json({ message: "Expense Deleted SuccessFully", dltExp });
    } catch (err) {
        res.status(500).json({ message: err });
    }
}

const searchExpense = async (req, res) => {
    try {
        const keyword = req.query.keyword;
        // console.log(keyword);
        const expense = await Expense.find({
            userId: req.user._id,
            title: {
                $regex: keyword,
                $options: "i",
            },
        })
        res.status(200).json(expense);
    } catch (err) {
        res.status(500).json({ message: err });
    }
}

const filterExpense = async (req, res) => {
    try {

    } catch (err) {
        res.status(500).json({ message: err });
    }
}

module.exports = { getAllExpense, addExpense, editExpense, dltExpense, searchExpense, filterExpense };