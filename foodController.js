const Food = require("../model/foodModel");

exports.getFoods = (req, res) => {
  Food.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
