import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all leases
// @route   GET /api/leases
// @access  Private
const getLeases = async (req, res) => {
  res.status(200).json({ message: 'Get all leases - Coming soon' });
};

// @desc    Get single lease
// @route   GET /api/leases/:id
// @access  Private
const getLease = async (req, res) => {
  res.status(200).json({ message: 'Get single lease - Coming soon' });
};

// @desc    Create new lease
// @route   POST /api/leases
// @access  Private (Landlord only)
const createLease = async (req, res) => {
  res.status(200).json({ message: 'Create lease - Coming soon' });
};

// @desc    Update lease
// @route   PUT /api/leases/:id
// @access  Private (Landlord only)
const updateLease = async (req, res) => {
  res.status(200).json({ message: 'Update lease - Coming soon' });
};

// @desc    Delete lease
// @route   DELETE /api/leases/:id
// @access  Private (Landlord/Admin only)
const deleteLease = async (req, res) => {
  res.status(200).json({ message: 'Delete lease - Coming soon' });
};

// Routes
router.route('/')
  .get(protect, getLeases)
  .post(protect, authorize('landlord', 'admin'), createLease);

router.route('/:id')
  .get(protect, getLease)
  .put(protect, authorize('landlord', 'admin'), updateLease)
  .delete(protect, authorize('landlord', 'admin'), deleteLease);

export default router;
