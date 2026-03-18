const Medicine = require('../models/Medicine');

// @desc    Get all medicines
// @route   GET /api/v1/medicines
// @access  Private (Logged in users & admins)
const getMedicines = async (req, res, next) => {
    try {
        const medicines = await Medicine.find({}).populate('addedBy', 'name email');
        res.json(medicines);
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new medicine
// @route   POST /api/v1/medicines
// @access  Private/Admin
const createMedicine = async (req, res, next) => {
    try {
        const { name, category, price, stock, description } = req.body;

        const medicine = new Medicine({
            name,
            category,
            price,
            stock,
            description,
            addedBy: req.user._id // Attached by the 'protect' middleware
        });

        const createdMedicine = await medicine.save();
        res.status(201).json(createdMedicine);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a medicine
// @route   PUT /api/v1/medicines/:id
// @access  Private/Admin
const updateMedicine = async (req, res, next) => {
    try {
        const { name, category, price, stock, description } = req.body;

        const medicine = await Medicine.findById(req.params.id);

        if (medicine) {
            medicine.name = name || medicine.name;
            medicine.category = category || medicine.category;
            medicine.price = price || medicine.price;
            medicine.stock = stock || medicine.stock;
            medicine.description = description || medicine.description;

            const updatedMedicine = await medicine.save();
            res.json(updatedMedicine);
        } else {
            res.status(404);
            throw new Error('Medicine not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a medicine
// @route   DELETE /api/v1/medicines/:id
// @access  Private/Admin
const deleteMedicine = async (req, res, next) => {
    try {
        const medicine = await Medicine.findById(req.params.id);

        if (medicine) {
            await medicine.deleteOne();
            res.json({ message: 'Medicine removed successfully' });
        } else {
            res.status(404);
            throw new Error('Medicine not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMedicines,
    createMedicine,
    updateMedicine,
    deleteMedicine
};