const Product = require("../models/product");

exports.getUsers = async (req, res) => {
  try {
    const users = await Product.getAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const id = await Product.create(name, email);
    res.status(201).json({ id, name, email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
