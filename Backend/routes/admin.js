const express = require("express");
const router = express.Router();
const pool = require("../db");

//  need to get dashboard first
router.get("/dashboard", async (req,res) => {
    try {
        const users = await pool.query("SELECT COUNT(*) FROM users")
        const stores = await pool.query("SELECT COUNT(*) FROM stores")
        const ratings = await pool.query("SELECT COUNT(*) FROM ratings")
        
    res.json
({
        totalusers: users.row[0].count,
        totalstores: stores.row[0].count, 
        totalratings: ratings.row[0].count,
    });
    } 
    catch (err) {
        console.error(err)
        res.status (500).json({ error: "server error"})
    }})

// add new user

router.post("/add-user", async (req,res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, password, address, role]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error adding user' });
  }
});

// add new stores 
router.post("/add-stores", async (req,res) => {
  try {
    const { name, email, password, address, owner_id } = req.body;

    const result = await pool.query(
      `INSERT INTO stores (name, email, password, address, owner_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, password, address, owner_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error adding store' });
  }
});

module.exports = router;