const express = require('express');
const router = express.Router();
const {
    getMedicines,
    createMedicine,
    updateMedicine,
    deleteMedicine
} = require('../controllers/medicineController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Route: /api/v1/medicines
// GET is available to any logged-in user. POST is restricted to admins.
router.route('/')
    .get(protect, getMedicines)
    .post(protect, adminOnly, createMedicine);

// Route: /api/v1/medicines/:id
// PUT and DELETE require the specific item ID and are restricted to admins.
router.route('/:id')
    .put(protect, adminOnly, updateMedicine)
    .delete(protect, adminOnly, deleteMedicine);

module.exports = router;