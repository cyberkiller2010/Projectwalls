const { db } = require('../config/firebase');

class Booking {
  static async create(bookingData) {
    try {
      const docRef = await db.collection('bookings').add(bookingData);
      return { id: docRef.id, ...bookingData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('bookings').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async getByUser(userId) {
    try {
      const snapshot = await db.collection('bookings')
        .where('userId', '==', userId)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('bookings').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }

  static async cancel(id) {
    try {
      await db.collection('bookings').doc(id).update({ status: 'cancelled' });
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Booking;
