const express = require("express");
const Payment = require("../models/Payment");

const { v4: uuidv4 } = require("uuid");


// Endpoint to intitate a payment
const intiatePayment = async (req, res) => {
    const { userId, amount } = req.body;

    try {
        const transactionId = uuidv4();
        const newPayment = await Payment.create({
            userId,
            amount,
            status: 'pending',
            transactionId,
        });


        // Here you would implement payment processor (Paystack, Stripe, Paypal) to actually process the payment.

        res.status(201).json({ 
            message: "Payment successfull",
            payment: newPayment
        });
    }catch(error) {
        res.status(500).json({ message: "Error initializing payment", error: error.message });
    }
};



const confirmPayment = async (req, res) => {
    const { transactionId, status } = req.body;

    try{
        const payment = await Payment.findOne({ where: { transactionId } });

        if(!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        // Update the payment service
        payment.status = status;
        await payment.save();

        res.json({ message:  'Payment status updated successfully',
            payment
         });
    }catch(error){
        console.error("Error confirming Payment", error.message)
    }
};

const getPaymentStatus = async (req, res) => {
   const { transactionId } = req.body;

   try {
    const payment = await Payment.findOne({ where: {transactionId} });

    if(!payment) {
        return res.status(404).json({ message: "Payment not found" });
    }

    res.json({
        transactionId: payment.transactionId,
        status: payment.status,
        amount: payment.amount,
        userId: payment.userId,
    });
   }catch(error) {
      res.status(500).json({ message: "Error retrieving payment status", error: error.message });
   }
};

module.exports = { intiatePayment, confirmPayment, getPaymentStatus };


























