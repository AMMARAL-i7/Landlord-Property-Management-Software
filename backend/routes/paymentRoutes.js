import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
const getPayments = async (req, res) => {
  res.status(200).json({ message: 'Get all payments - Coming soon' });
};

// @desc    Get single payment
// @route   GET /api/payments/:id
// @access  Private
const getPayment = async (req, res) => {
  res.status(200).json({ message: 'Get single payment - Coming soon' });
};

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private (Tenant)
const createPayment = async (req, res) => {
  res.status(200).json({ message: 'Create payment - Coming soon' });
};

// @desc    Update payment
// @route   PUT /api/payments/:id
// @access  Private
const updatePayment = async (req, res) => {
  res.status(200).json({ message: 'Update payment - Coming soon' });
};

// Routes
router.route('/')
  .get(protect, getPayments)
  .post(protect, authorize('tenant', 'admin'), createPayment);

router.route('/:id')
  .get(protect, getPayment)
  .put(protect, updatePayment);

export default router;
