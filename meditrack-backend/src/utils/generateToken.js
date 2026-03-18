const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  // Signs a token with user ID and role that expires in 30 days
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;