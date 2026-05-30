const { db } = require('../config/firebase');

class Ticket {
  static async create(ticketData) {
    try {
      const docRef = await db.collection('tickets').add(ticketData);
      return { id: docRef.id, ...ticketData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('tickets').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async getByBooking(bookingId) {
    try {
      const snapshot = await db.collection('tickets')
        .where('bookingId', '==', bookingId)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('tickets').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Ticket;
