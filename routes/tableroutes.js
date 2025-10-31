
// const express = require('express');
// const router = express.Router();
// const Table = require('../models/table');

// // POST - Create a new table
// router.post('/', async (req, res) => {
//   try {
//     const { tableNumber } = req.body;

//     const newTable = new Table({ tableNumber });
//     await newTable.save();

//     res.status(201).json(newTable);
//   } catch (error) {
//     console.error('❌ Table Create Error:', error);
//     res.status(500).json({ error: 'Failed to create table' });
//   }
// });

// // GET - Get all tables
// router.get('/', async (req, res) => {
//   try {
//     const tables = await Table.find();
//     res.json(tables);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch tables' });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const Table = require('../models/table');

// POST - Create one or multiple tables
router.post('/', async (req, res) => {
  try {
    let tables = req.body;

    // If the client sends a single object, convert it into an array
    if (!Array.isArray(tables)) {
      tables = [tables];
    }

    // Validate each table
    for (let t of tables) {
      if (!t.tableNumber) {
        return res.status(400).json({ error: 'Each table must have tableNumber' });
      }
    }

    // Insert all tables at once
    const createdTables = await Table.insertMany(tables);

    res.status(201).json(createdTables);

  } catch (error) {
    console.error('❌ Table Create Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET - Get all tables
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (error) {
    console.error('❌ Table Fetch Error:', error);
    res.status(500).json({ error: 'Failed to fetch tables' });
  }
});

module.exports = router;
