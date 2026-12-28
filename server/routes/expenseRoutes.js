const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");
const Person = require("../models/Person");

// GET all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("paidBy")
      .sort({ date: -1 });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new expense
router.post("/", async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body;

   if (
  !description ||
  !description.trim() ||
  !Number.isFinite(Number(amount)) ||
  Number(amount) <= 0 ||
  !paidBy
) {
  return res.status(400).json({
    message: "Please provide valid expense details.",
  });
}

    const person = await Person.findById(paidBy);

    if (!person) {
      return res.status(400).json({
        message: "Person not found.",
      });
    }

    const expense = new Expense({
      description,
      amount,
      paidBy,
    });

    await expense.save();

    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// PUT to edit an expense
router.put("/:id", async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body;

    if (
      (description !== undefined &&
        (typeof description !== "string" || !description.trim())) ||
      (amount !== undefined &&
        (!Number.isFinite(Number(amount)) || Number(amount) <= 0))
    ) {
      return res.status(400).json({
        message: "Please provide valid expense details.",
      });
    }

    if (paidBy !== undefined) {
      const person = await Person.findById(paidBy);

      if (!person) {
        return res.status(400).json({
          message: "Person not found.",
        });
      }
    }

    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("paidBy");

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found.",
      });
    }

    res.status(200).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found.",
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;