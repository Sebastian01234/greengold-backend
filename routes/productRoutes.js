const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


// 🌱 CREATE PRODUCT (FARMER ONLY)
router.post(
  "/",
  protect,
  authorizeRoles("farmer"),
  async (req, res) => {
    try {
      const product = await Product.create({
        farmer: req.user._id,
        name: req.body.name,
        category: req.body.category,
        quantity: req.body.quantity,
        price: req.body.price,
        description: req.body.description,
        image: req.body.image, // Cloudinary URL
      });

      res.status(201).json(product);

    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error.message });
    }
  }
);


// 🛒 GET ALL PRODUCTS (MARKETPLACE)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("farmer", "name");

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 🌾 GET FARMER PRODUCTS
router.get(
  "/my",
  protect,
  authorizeRoles("farmer"),
  async (req, res) => {
    try {
      const products = await Product.find({
        farmer: req.user._id,
      });

      res.json(products);

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);


// ❌ DELETE PRODUCT
router.delete(
  "/:id",
  protect,
  authorizeRoles("farmer", "admin"),
  async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({ message: "Not found" });
      }

      await product.deleteOne();

      res.json({ message: "Deleted successfully" });

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;