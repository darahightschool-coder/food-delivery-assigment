const bcrypt = require("bcrypt");
const User = require("../model/userModel");

exports.register = (req, res) => {
  const { name, email, password } = req.body;
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ error: err });
    User.create({ name, email, password: hashedPassword }, (err) => {
      if (err) return res.status(500).json({ error: "Register failed" });
      res.json({ message: "User registered successfully!" });
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  User.findByEmail(email, (err, results) => {
    if (err || results.length === 0)
      return res.status(401).json({ error: "User not found" });
    bcrypt.compare(password, results[0].password, (err, match) => {
      if (match) res.json({ message: "Login success", user: results[0] });
      else res.status(401).json({ error: "Wrong password" });
    });
  });
};
