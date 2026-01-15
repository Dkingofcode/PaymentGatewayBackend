const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user");


const app = express();

app.use(cors({
  origin: "http://localhost:5173", // or 5173 if Vite
  credentials: true,
}));


app.get("/", () => {
    console.log("User service running");
})
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

module.exports = app;
