import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all maintenance requests
// @route   GET /api/maintenance
// @access  Private
const getMaintenanceRequests = async (req, res) => {
  res.status(200).json({ message: 'Get all maintenance requests - Coming soon' });
};

// @desc    Get single maintenance request
// @route   GET /api/maintenance/:id
// @access  Private
const getMaintenanceRequest = async (req, res) => {
  res.status(200).json({ message: 'Get single maintenance request - Coming soon' });
};

// @desc    Create new maintenance request
// @route   POST /api/maintenance
// @access  Private (Tenant)
const createMaintenanceRequest = async (req, res) => {
  res.status(200).json({ message: 'Create maintenance request - Coming soon' });
};

// @desc    Update maintenance request
// @route   PUT /api/maintenance/:id
// @access  Private
const updateMaintenanceRequest = async (req, res) => {
  res.status(200).json({ message: 'Update maintenance request - Coming soon' });
};

// @desc    Delete maintenance request
// @route   DELETE /api/maintenance/:id
// @access  Private
const deleteMaintenanceRequest = async (req, res) => {
  res.status(200).json({ message: 'Delete maintenance request - Coming soon' });
};

// Routes
router.route('/')
  .get(protect, getMaintenanceRequests)
  .post(protect, authorize('tenant', 'landlord', 'admin'), createMaintenanceRequest);

router.route('/:id')
  .get(protect, getMaintenanceRequest)
  .put(protect, updateMaintenanceRequest)
  .delete(protect, deleteMaintenanceRequest);

export default router;
