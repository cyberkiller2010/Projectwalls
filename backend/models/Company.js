const { db } = require('../config/firebase');

class Company {
  static async create(companyData) {
    try {
      const docRef = await db.collection('companies').add(companyData);
      return { id: docRef.id, ...companyData };
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const doc = await db.collection('companies').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  static async getAll() {
    try {
      const snapshot = await db.collection('companies').get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      await db.collection('companies').doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      await db.collection('companies').doc(id).delete();
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Company;
