const express = require("express");
//const { registerUser } = require("../controllers/");
const { pay, confirmPayment, getPaymentStatus } = require("../controllers/payment");


const router = express.Router();

router.post("/pay", pay);
router.post("/confirm-payment", confirmPayment);
router.get("/status", getPaymentStatus);


module.exports = router;