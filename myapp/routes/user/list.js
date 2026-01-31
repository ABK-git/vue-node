const express = require('express');
const router = express.Router();
const { getDb } = require('./db');

/**
 * GET /api/user/list
 */
router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const users = db.collection('notes');
    console.log("test")
    const list = await users.find({}).toArray();

    res.json({
      success: true,
      data: list
    });
  } catch (err) {
    console.error(err)
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
