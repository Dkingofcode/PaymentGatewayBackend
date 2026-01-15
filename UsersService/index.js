const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/database");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

sequelize.authenticate().then(() => {
    console.log('Database connected...');
}).catch((err)  => {
    console.error("Unable to connect to database:", err);
});
 


app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});

















