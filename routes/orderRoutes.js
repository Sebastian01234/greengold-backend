const express = require("express");

const router = express.Router();

const Order =
  require("../models/Order");

const Product =
  require("../models/Product");

const protect =
  require("../middleware/authMiddleware");

const authorizeRoles =
  require("../middleware/roleMiddleware");


/* PLACE ORDER */

router.post(
  "/",

  protect,

  authorizeRoles("buyer"),

  async (req, res) => {

    try {

      const {
        productId,
        quantity,
      } = req.body;

      const product =
        await Product.findById(
          productId
        );

      if (!product) {

        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      const totalPrice =
        quantity * product.price;

      const order =
        await Order.create({

          buyer:
            req.user._id,

          farmer:
            product.farmer,

          product:
            product._id,

          quantity,

          totalPrice,

        });

      res.status(201).json(order);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);


/* BUYER ORDERS */

router.get(
  "/my",

  protect,

  authorizeRoles("buyer"),

  async (req, res) => {

    try {

      const orders =
        await Order.find({

          buyer:
            req.user._id,

        })
        .populate("product")
        .populate(
          "farmer",
          "name"
        );

      res.json(orders);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);


/* FARMER ORDERS */

router.get(
  "/farmer",

  protect,

  authorizeRoles("farmer"),

  async (req, res) => {

    try {

      const orders =
        await Order.find({

          farmer:
            req.user._id,

        })
        .populate("product")
        .populate(
          "buyer",
          "name email"
        );

      res.json(orders);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);

module.exports = router;