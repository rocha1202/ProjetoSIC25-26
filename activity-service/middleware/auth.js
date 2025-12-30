const jwt = require("jsonwebtoken");

module.exports = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;

  const token = authHeader.split(" ")[1];
  return jwt.decode(token);
};
