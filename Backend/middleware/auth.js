// middleware/authMiddleware.js
import jwt from 'jsonwebtoken';

/**
 * Middleware to verify a JWT token and authenticate the user.
 * It reads the token from the 'Authorization: Bearer <token>' header.
 * If the token is valid, it attaches the userId to the request object.
 */
 const authuser = async (req, res, next) => {
  // 1. Get the token from the request header
  const authHeader = req.headers.authorization;

  // Check if header exists and starts with 'Bearer '
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // 401 Unauthorized: Access denied because no token was provided or formatted incorrectly.
    return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
  }

  // Extract the token part (skip 'Bearer ')
  const token = authHeader.split(' ')[1];

  try {
    // 2. Verify the token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // The createToken function encodes the user's ID: jwt.sign({ id }, ...)

    // 3. Attach the userId from the token payload to the request object
    // This makes the user's ID available in all subsequent controllers (e.g., getProfile, uploadAvatar)
    req.userId = decoded.id; 
    
    // 4. Proceed to the next middleware or route handler (Access Granted)
    next();

  } catch (error) {
    // Handle invalid token (expired, wrong signature, etc.)
    if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Token expired. Please log in again.' });
    }
    // 401 Unauthorized: Token is invalid.
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
};
export default authuser;