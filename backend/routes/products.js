const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', async (req,res) => {
  const products = await Product.find();
  res.json(products);
});

router.get('/:id', async (req,res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

router.post('/', auth, admin, async (req,res) => {
  const p = await Product.create(req.body);
  res.json(p);
});

router.put('/:id', auth, admin, async (req,res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new:true });
  res.json(p);
});

module.exports = router;
