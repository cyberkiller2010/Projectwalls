const { db } = require('../config/firebase');

class Bus {
  static async create(busData) {
    try {
      const docRef = await db.collection('buses').add(busData);
      return { id: docRef.id, ...busData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('buses').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async getByCompany(companyId) {
    try {
      const snapshot = await db.collection('buses')
        .where('companyId', '==', companyId)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('buses').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      await db.collection('buses').doc(id).delete();
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Bus;
