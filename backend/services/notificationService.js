const { db } = require('../config/firebase');

class NotificationService {
  static async sendNotification(userId, notification) {
    try {
      await db.collection('notifications').add({
        userId,
        ...notification,
        createdAt: new Date(),
        read: false,
      });
      return true;
    } catch (error) {
      throw error;
    }
  }

  static async getNotifications(userId) {
    try {
      const snapshot = await db.collection('notifications')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  static async markAsRead(notificationId) {
    try {
      await db.collection('notifications').doc(notificationId).update({ read: true });
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = NotificationService;
