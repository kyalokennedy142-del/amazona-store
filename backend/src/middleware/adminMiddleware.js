// backend/src/middleware/adminMiddleware.js
export const admin = (req, res, next) => {
  // Requires protect middleware to have run first (sets req.user)
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as admin' });
  }
};