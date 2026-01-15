const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const paymentRoutes = require("./controllers/payment");
const app = express();

app.use(cors({
  origin: "http://localhost:5173", // or 5173 if Vite
  credentials: true,
}));

app.use(express.json());

app.get('/', (req, res) => {
   res.send("Payment Service is running");
});
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);


module.exports = app;
