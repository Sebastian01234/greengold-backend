const express = require("express");

const cors = require("cors");

const dotenv = require("dotenv");

dotenv.config();

const connectDB =
  require("./config/db");

/* ROUTES */

const authRoutes =
  require("./routes/authRoutes");

const productRoutes =
  require("./routes/productRoutes");

const orderRoutes =
  require("./routes/orderRoutes");

const userRoutes =
  require("./routes/userRoutes");

const mpesaRoutes = require("./routes/mpesaRoutes");

 

/* INITIALIZE EXPRESS */

// const express = require("express");
const app = express();

// 🔥 INCREASE LIMIT FOR AI IMAGES
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* CONNECT DATABASE */

connectDB();

/* MIDDLEWARE */

app.use(cors());


/* API ROUTES */

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/orders",
  orderRoutes
);

app.use(
  "/api/users",
  userRoutes
);

app.use("/api/mpesa", mpesaRoutes); 

app.use("/api/upload", require("./routes/uploadRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

/* SERVER */

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});