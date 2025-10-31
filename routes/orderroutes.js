const MenuItem = require('../models/menuitem');
const express = require('express');
const router = express.Router();
const Order = require('../models/order');

// POST - Create an order
router.post('/', async (req, res) => {
  try {
    const{ tableId, items } = req.body;

  // Check if all required fields are present
  if (!tableId || !Array.isArray(items) || items.length == 0) {
    return res.status(400).json({ error: 'Missing tableId or items' });
  }
    const order = new Order({tableId, items});
    await order.save();
    res.status(201).json(order);

  } catch (error) {
    console.error('❌ Error creating order:', error); // 👈 This line logs the real error
    res.status(400).json({ error: 'Failed to create order' });
  }
});

// GET - Get all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('tableId')
      .populate('items.menuItemId');
    res.json(orders);
  } catch (error) {
    console.error('❌ Error fetching orders:', error); // Optional
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;

