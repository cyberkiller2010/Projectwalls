const { db } = require('../config/firebase');

class Route {
  static async create(routeData) {
    try {
      const docRef = await db.collection('routes').add(routeData);
      return { id: docRef.id, ...routeData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('routes').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async getAll() {
    try {
      const snapshot = await db.collection('routes').get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('routes').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Route;
