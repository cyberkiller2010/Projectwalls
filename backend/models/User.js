const { db } = require('../config/firebase');

class User {
  static async create(userId, userData) {
    try {
      await db.collection('users').doc(userId).set(userData);
      return { id: userId, ...userData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('users').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('users').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }

  static async getAll() {
    try {
      const snapshot = await db.collection('users').get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
