const express = require("express");
const router = express.Router();
const FoodItem = require("../models/FoodItem");

// Get all food items
router.get("/", async (req, res) => {
  try {
    const foods = await FoodItem.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add a food item (optional, for admin)
router.post("/", async (req, res) => {
  try {
    const { name, price, image } = req.body;
    const newFood = new FoodItem({ name, price, image });
    await newFood.save();
    res.json({ message: "Food item added", food: newFood });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
