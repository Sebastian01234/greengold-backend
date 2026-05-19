const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const User =
  require("../models/User");


/* GET USER PROFILE */

router.get(
  "/profile",

  protect,

  async (req, res) => {

    try {

      const user =
        await User.findById(
          req.user._id
        ).select("-password");

      res.json(user);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);


/* UPDATE PROFILE */

router.put(
  "/profile",

  protect,

  async (req, res) => {

    try {

      const user =
        await User.findById(
          req.user._id
        );

      if (!user) {

        return res.status(404).json({
          message:
            "User not found",
        });
      }

      user.name =
        req.body.name ||
        user.name;

      user.email =
        req.body.email ||
        user.email;

      user.phone =
        req.body.phone ||
        user.phone;

      user.county =
        req.body.county ||
        user.county;

      const updatedUser =
        await user.save();

      res.json(updatedUser);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);

module.exports = router;