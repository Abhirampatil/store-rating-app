const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');
require('dotenv').config();


// signup
router.post("/signup", async (req,res) => {
    try {
        const { name, email, password, address, role }  = req.body;
        const hashpassword = await bcrypt.hash(password,10);
        const result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, hashpassword, address, role || 'NORMAL_USER']
      
    );
    const user = result.rows[0];
    delete user.password;
    res.json(user);

    } catch (err) {
        res.status(500).json({error: err.message});

    }
});

// login

router.post("/login", async (req,res) => {
    try {
        const {email, password} = req.body;
        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if(user.rows.length === 0) {
            return res.status(400).json({message:"User not found"});
        }
        const valid = await bcrypt.compare(password, user.rows[0].password);

        if(!valid){
            return res.status(400).json({message: "Invalid password"});
        }
        const token = jwt.sign(
            {id:user.rows[0].id, role:user.rows[0].role},
            process.env.JWT_SECRET
        );

        res.json({ token, user: user.rows[0] });
    } catch (err) {
        res.status(500).json({error: err.message});

    }
});

module.exports = router;