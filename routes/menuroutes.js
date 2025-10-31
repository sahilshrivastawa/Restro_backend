const express = require('express');
const router = express.Router();
const MenuItem = require('../models/menuitem');

// POST - Create one or multiple menu items
router.post('/', async (req, res) => {
  try {
    let items = req.body;

    // If single object is sent, convert to array
    if (!Array.isArray(items)) {
      items = [items];
    }

    // Validate each item
    for (let item of items) {
      if (!item.name || !item.price || !item.category) {
        return res.status(400).json({ error: 'Each menu item must have name, price, and category' });
      }
    }

    // Optional: Remove duplicates by name
    const existingItems = await MenuItem.find({
      name: { $in: items.map(i => i.name) }
    });
    const existingNames = existingItems.map(i => i.name);

    // Keep only new items
    items = items.filter(i => !existingNames.includes(i.name));

    if (items.length === 0) {
      return res.status(400).json({ error: 'All menu items already exist' });
    }

    // Insert all new items
    const createdItems = await MenuItem.insertMany(items);
    res.status(201).json(createdItems);

  } catch (error) {
    console.error('❌ Error creating menu item:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET - Get all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find();
    res.json(menuItems);
  } catch (error) {
    console.error('❌ Error fetching menu items:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
});

module.exports = router;
