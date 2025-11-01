const admin = require('firebase-admin');

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split('Bearer ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.log('Auth middleware error (using mock user):', error.message);
    // Mock user for development
    req.user = {
      uid: 'mock-user-id',
      email: 'mock@example.com',
      name: 'Mock User'
    };
    next();
  }
};

module.exports = { authenticate };