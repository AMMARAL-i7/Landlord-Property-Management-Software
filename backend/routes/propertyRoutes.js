import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
  res.status(200).json({ message: 'Get all properties - Coming soon' });
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
const getProperty = async (req, res) => {
  res.status(200).json({ message: 'Get single property - Coming soon' });
};

// @desc    Create new property
// @route   POST /api/properties
// @access  Private (Landlord only)
const createProperty = async (req, res) => {
  res.status(200).json({ message: 'Create property - Coming soon' });
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Landlord only)
const updateProperty = async (req, res) => {
  res.status(200).json({ message: 'Update property - Coming soon' });
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Landlord only)
const deleteProperty = async (req, res) => {
  res.status(200).json({ message: 'Delete property - Coming soon' });
};

// Routes
router.route('/')
  .get(getProperties)
  .post(protect, authorize('landlord', 'admin'), createProperty);

router.route('/:id')
  .get(getProperty)
  .put(protect, authorize('landlord', 'admin'), updateProperty)
  .delete(protect, authorize('landlord', 'admin'), deleteProperty);

export default router;
