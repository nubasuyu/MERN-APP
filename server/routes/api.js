const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ message: 'MERN App Connected to MongoDB Atlas & Azure ✅' });
});

module.exports = router;