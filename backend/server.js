require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");


mongoose
  .connect(
    process.env.MONGO_URI
)
  .then(() => {
    console.log("✅ MongoDB connected");

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
  });









const SECRET = process.env.JWT_SECRET;

const adminUser = {
  email: "admin@grocery.com",
  password: bcrypt.hashSync("admin123", 8)
};

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


const Product = require("./models/Product");


const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "No token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});


app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/products", verifyAdmin, async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});


app.put("/products/:id", verifyAdmin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(product);
});


app.delete("/products/:id", verifyAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email !== adminUser.email) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = bcrypt.compareSync(password, adminUser.password);
  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { role: "admin" },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});




