const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { db } = require('../config/firebase');

class PaymentService {
  static async processPayment(paymentData) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: paymentData.amount,
        currency: paymentData.currency || 'usd',
        payment_method: paymentData.paymentMethodId,
        confirm: true,
      });

      await db.collection('payments').add({
        ...paymentData,
        stripeId: paymentIntent.id,
        status: paymentIntent.status,
        createdAt: new Date(),
      });

      return paymentIntent;
    } catch (error) {
      throw error;
    }
  }

  static async confirmPayment(confirmData) {
    try {
      const paymentIntent = await stripe.paymentIntents.confirm(confirmData.paymentIntentId);
      return paymentIntent;
    } catch (error) {
      throw error;
    }
  }

  static async getPaymentStatus(paymentIntentId) {
    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      return paymentIntent;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = PaymentService;
