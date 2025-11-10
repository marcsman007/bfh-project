const express = require('express');
const { getMenu, addMenuItem } = require('../controllers/menuController');
const MenuItem = require('../models/MenuItem');

const router = express.Router();

// Existing routes
router.get('/', getMenu);
router.post('/', addMenuItem);

// DELETE a menu item by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await MenuItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Menu item not found' });
    res.json({ message: 'Menu item deleted successfully', deleted });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting menu item', error });
  }
});

module.exports = router;
