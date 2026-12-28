const express = require("express");
const router = express.Router();

const Person = require("../models/Person");
const Expense = require("../models/Expense");

// GET all people
router.get("/", async (req, res) => {
  try {
    const people = await Person.find();
    res.status(200).json(people);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new person
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Person name is required.",
      });
    }

    const existingPerson = await Person.findOne({
  name: name.trim()
}).collation({ locale: 'en', strength: 2 });

    if (existingPerson) {
      return res.status(400).json({
        message: "Person already exists.",
      });
    }

    const person = new Person({ name: name.trim() });
    await person.save();

    res.status(201).json(person);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a person and their expenses
router.delete("/:id", async (req, res) => {
  try {
    const person = await Person.findByIdAndDelete(req.params.id);

    if (!person) {
      return res.status(404).json({
        message: "Person not found.",
      });
    }

    await Expense.deleteMany({ paidBy: req.params.id });

    res.status(200).json({
      message: "Person and their expenses deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;