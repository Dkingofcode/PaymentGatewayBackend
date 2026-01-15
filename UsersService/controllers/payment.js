const express = require("express");
const axios = require('axios');

const pay = async (req, res) => {
    const { userId, amount } = req.body;

    try {
        const response = await axios.post("http://localhost:4000/api/payment/initiate", { userId, amount });

        res.json({
            message: 'Payment intiated successfully',
            payment: response.data.payment,
        });
    }catch(error) {
        res.status(500).json({ message: "Error initiating payment", error: error.message });
    }
};


const confirmPayment = async (req, res) => {
    const { transactionId } = req.body;

    try {
        // Call the payment service to get the payment status
        const response = await axios.post("http://localhost:4000/api/payment/status", { transactionId });
        
        res.json({
            message: 'Payment status retrieved successfully',
            paymentStatus: response.data,
        });
    }catch(error) {
        res.status(500).json({ message: "Error retrieving payment status", error: error.message });
    }
};


module.exports = { pay, confirmPayment };