const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("x-auth-token");

  if (!token) return res.status(401).json("No token");

  try {
    const decoded = jwt.verify(token, "secretkey");
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json("Invalid token");
  }
};
