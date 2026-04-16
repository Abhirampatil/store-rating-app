const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');


// ADD or UPDATE rating
router.post('/', auth, async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    const existing = await pool.query(
      `SELECT * FROM ratings WHERE user_id=$1 AND store_id=$2`,
      [user_id, store_id]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        `UPDATE ratings SET rating=$1 WHERE user_id=$2 AND store_id=$3`,
        [rating, user_id, store_id]
      );

      return res.json({ message: 'Rating updated' });
    }

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user_id, store_id, rating]
    );

    res.json({ message: 'Rating added' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;