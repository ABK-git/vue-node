const express = require('express');
const router = express.Router();
const { getDb } = require('./db');

/**
 * POST /api/user/register
 */
router.post('/', async (req, res) => {
  try {
    const db = await getDb();
    const users = db.collection('notes');

    const { name, age, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'name and email are required'
      });
    }

    const result = await users.insertOne({
      name,
      age,
      email,
      createdAt: new Date()
    });

    res.json({
      success: true,
      insertedId: result.insertedId
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
