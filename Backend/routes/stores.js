const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const pool = require("../db");




// get all stores
router.get("/", auth, async (req, res) => {
  try {
    const { sortBy = "name", order = "asc" } = req.query;

    const validFields = ["name", "email", "address", "average_rating"];
    const validOrder = ["asc", "desc"];

    const sortField = validFields.includes(sortBy) ? sortBy : "name";
    const sortOrder = validOrder.includes(order.toLowerCase()) ? order : "asc";

const stores = await pool.query(`
  SELECT s.*, 
  COALESCE(AVG(r.rating),0) as average_rating,
  (SELECT rating FROM ratings 
  WHERE user_id = $1 AND store_id = s.id) as user_rating
  FROM stores s
  LEFT JOIN ratings r ON s.id = r.store_id
  GROUP BY s.id
  ORDER BY ${sortField} ${sortOrder}
  `, [req.user.id]);

    res.json(stores.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// add store
router.post('/add', auth, async (req,res) =>{
    try{
        if(req.user.role !== 'ADMIN') {
            return res.status(403).json({message: "access denied"});
        }
            const {name, email, address, owner_id} = req.body; 
            const store = await pool.query(
            'INSERT INTO stores (name, email, address, owner_id) VALUES ($1,$2,$3,$4) RETURNING *',
            [name,email,address,owner_id]
        );
        res.json(store.rows[0]);
    } catch (err) {
        res.status(500).json({error: err.message});
    }

});

module.exports = router;
