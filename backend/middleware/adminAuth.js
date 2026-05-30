const { db } = require('../config/firebase');
const { verifyToken } = require('./auth');

const isAdmin = async (req, res, next) => {
  try {
    await verifyToken(req, res, () => {});
    
    const adminRef = await db.collection('admins').doc(req.user.uid).get();
    if (!adminRef.exists) {
      return res.status(403).json({ error: 'Admin access required' });
    }
    
    next();
  } catch (error) {
    res.status(403).json({ error: 'Forbidden' });
  }
};

module.exports = { isAdmin };
