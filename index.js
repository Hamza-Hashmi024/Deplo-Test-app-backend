const dotenv = require("dotenv");
const express = require("express");
const connectDB = require('./config/connectDB')
dotenv.config();
const app = express();
const cors = require('cors')
const port = process.env.PORT;
const contactRoutes = require("./routes/contactRoutes");

app.use(express.json());

app.use(cors({
  origin: process.env.FRONTEND_URL,  
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use("/api", contactRoutes);
connectDB();

app.get("/", (req, res) => {
  res.json({ message: "Hello from backend!", time: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(` Backend running on port ${port}`);
});