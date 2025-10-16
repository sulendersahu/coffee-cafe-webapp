const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const router = express.Router();

// place order
router.post('/', auth, async (req,res)=>{
  const { items, total } = req.body;
  const order = await Order.create({ user: req.user._id, items, total });

  const populated = await order.populate('user').then(o=>o.populate('items.product'));

  const io = req.app.get('io');
  io.to('admins').emit('newOrder', populated);

  res.json(populated);
});

// user orders
router.get('/mine', auth, async (req,res)=>{
  const orders = await Order.find({ user: req.user._id }).populate('items.product');
  res.json(orders);
});

// admin all orders
router.get('/', auth, admin, async (req,res)=>{
  const orders = await Order.find().populate('user').populate('items.product');
  res.json(orders);
});

// admin update status
router.put('/:id/status', auth, admin, async (req,res)=>{
  const { status } = req.body;
  const o = await Order.findByIdAndUpdate(req.params.id, { status }, { new:true }).populate('user');

  const io = req.app.get('io');
  if (o && o.user) {
    io.to(o.user._id.toString()).emit('orderUpdated', o);
    io.to('admins').emit('orderUpdated', o);
  }

  res.json(o);
});

module.exports = router;