const express = require('express');
const {
  getCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  patchCompanyStatus,
  deleteCompany,
  addCompanyLocation,
  updateCompanyLocation,
  deleteCompanyLocation,
  addCompanyDocument,
  updateCompanyDocument,
  deleteCompanyDocument,
} = require('../controllers/companyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getCompanies);
router.get('/:id', protect, getCompanyById);
router.post('/', protect, createCompany);
router.put('/:id', protect, updateCompany);
router.patch('/:id/status', protect, patchCompanyStatus);
router.delete('/:id', protect, deleteCompany);

router.post('/:id/locations', protect, addCompanyLocation);
router.put('/:id/locations/:locationId', protect, updateCompanyLocation);
router.delete('/:id/locations/:locationId', protect, deleteCompanyLocation);

router.post('/:id/documents', protect, addCompanyDocument);
router.put('/:id/documents/:documentId', protect, updateCompanyDocument);
router.delete('/:id/documents/:documentId', protect, deleteCompanyDocument);

module.exports = router;
