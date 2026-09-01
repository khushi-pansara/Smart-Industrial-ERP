const mongoose = require('mongoose');
const Company = require('../models/Company');
const { sendSuccess, sendError } = require('../utils/response');

const normalizeStatus = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return 'active';

  const lower = raw.toLowerCase();
  if (['active', 'inactive'].includes(lower)) return lower;
  return 'active';
};

const sanitizeCompany = (company) => {
  if (!company) return null;

  const doc = company.toObject ? company.toObject() : company;
  const code = doc.code || doc.companyCode || 'COMP';
  const status = normalizeStatus(doc.status || 'active');

  return {
    ...doc,
    id: doc._id,
    _id: doc._id,
    code,
    companyCode: doc.companyCode || code,
    status,
    legalName: doc.legalName || doc.name || 'Company',
    displayName: doc.displayName || doc.name || 'Company',
    primaryEmail: doc.primaryEmail || doc.email || '',
    primaryPhone: doc.primaryPhone || doc.phone || '',
    registeredAddress: doc.registeredAddress || {},
    communicationAddress: doc.communicationAddress || {},
    contacts: doc.contacts || {},
    bank: doc.bank || {},
    operations: doc.operations || {},
    numbering: doc.numbering || {},
    sharing: doc.sharing || {},
    locations: Array.isArray(doc.locations) ? doc.locations : [],
    documents: Array.isArray(doc.documents) ? doc.documents : [],
  };
};

const getCompanies = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company management data is unavailable.', 503);
  }

  try {
    const companies = await Company.find({}).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, 'Companies fetched successfully.', companies.map(sanitizeCompany), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch companies.', 500);
  }
};

const getCompanyById = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company details are unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    return sendSuccess(res, 'Company fetched successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to fetch company.', 500);
  }
};

const createCompany = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company creation is unavailable.', 503);
  }

  try {
    const payload = req.body || {};
    const name = String(payload.name || payload.legalName || '').trim();
    const code = String(payload.code || payload.companyCode || '').trim();
    const email = String(payload.email || payload.primaryEmail || '').trim().toLowerCase();
    const phone = String(payload.phone || payload.primaryPhone || '').trim();

    if (!name || !code) {
      return sendError(res, 'Company name and code are required.', 400);
    }

    const existingCode = await Company.findOne({ code: code.toUpperCase() });
    if (existingCode) {
      return sendError(res, 'A company with this code already exists.', 400);
    }

    if (email) {
      const existingEmail = await Company.findOne({ primaryEmail: email });
      if (existingEmail) {
        return sendError(res, 'A company with this email already exists.', 400);
      }
    }

    const company = await Company.create({
      name,
      code: code.toUpperCase(),
      email,
      phone,
      address: payload.address || payload.registeredAddress?.addressLine1 || '',
      status: normalizeStatus(payload.status || 'active'),
      legalName: payload.legalName || name,
      displayName: payload.displayName || name,
      companyCode: payload.companyCode || code.toUpperCase(),
      businessType: payload.businessType || 'Manufacturing',
      industry: payload.industry || '',
      constitution: payload.constitution || '',
      incorporationDate: payload.incorporationDate || '',
      website: payload.website || '',
      primaryEmail: payload.primaryEmail || email,
      primaryPhone: payload.primaryPhone || phone,
      alternatePhone: payload.alternatePhone || '',
      companyDescription: payload.companyDescription || payload.description || '',
      gstin: payload.gstin || '',
      pan: payload.pan || '',
      cin: payload.cin || '',
      tan: payload.tan || '',
      udyamNumber: payload.udyamNumber || '',
      iecNumber: payload.iecNumber || '',
      msmeRegistered: Boolean(payload.msmeRegistered),
      gstRegistered: Boolean(payload.gstRegistered !== false),
      gstRegistrationType: payload.gstRegistrationType || 'Regular',
      defaultGST: payload.defaultGST || '18',
      registeredAddress: payload.registeredAddress || {},
      communicationAddress: payload.communicationAddress || payload.registeredAddress || {},
      contacts: payload.contacts || {},
      bank: payload.bank || {},
      operations: payload.operations || {},
      numbering: payload.numbering || {},
      sharing: payload.sharing || {},
      locations: Array.isArray(payload.locations) ? payload.locations : [],
      documents: Array.isArray(payload.documents) ? payload.documents : [],
    });

    return sendSuccess(res, 'Company created successfully.', sanitizeCompany(company), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to create company.', error.statusCode || 500);
  }
};

const updateCompany = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company update is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    const payload = req.body || {};

    if (payload.name) company.name = String(payload.name).trim();
    if (payload.code) {
      const nextCode = String(payload.code).trim().toUpperCase();
      const duplicate = await Company.findOne({ code: nextCode, _id: { $ne: company._id } });
      if (duplicate) {
        return sendError(res, 'Another company with this code already exists.', 400);
      }
      company.code = nextCode;
    }
    if (payload.companyCode) {
      company.companyCode = String(payload.companyCode).trim().toUpperCase();
    }
    if (payload.legalName) company.legalName = String(payload.legalName).trim();
    if (payload.displayName) company.displayName = String(payload.displayName).trim();
    if (payload.businessType) company.businessType = String(payload.businessType).trim();
    if (payload.industry !== undefined) company.industry = String(payload.industry).trim();
    if (payload.constitution !== undefined) company.constitution = String(payload.constitution).trim();
    if (payload.incorporationDate !== undefined) company.incorporationDate = String(payload.incorporationDate).trim();
    if (payload.website !== undefined) company.website = String(payload.website).trim();
    if (payload.primaryEmail !== undefined) company.primaryEmail = String(payload.primaryEmail).trim().toLowerCase();
    if (payload.primaryPhone !== undefined) company.primaryPhone = String(payload.primaryPhone).trim();
    if (payload.alternatePhone !== undefined) company.alternatePhone = String(payload.alternatePhone).trim();
    if (payload.companyDescription !== undefined) company.companyDescription = String(payload.companyDescription).trim();
    if (payload.email !== undefined) company.email = String(payload.email).trim().toLowerCase();
    if (payload.phone !== undefined) company.phone = String(payload.phone).trim();
    if (payload.address !== undefined) company.address = String(payload.address).trim();
    if (payload.gstin !== undefined) company.gstin = String(payload.gstin).trim().toUpperCase();
    if (payload.pan !== undefined) company.pan = String(payload.pan).trim().toUpperCase();
    if (payload.cin !== undefined) company.cin = String(payload.cin).trim().toUpperCase();
    if (payload.tan !== undefined) company.tan = String(payload.tan).trim().toUpperCase();
    if (payload.udyamNumber !== undefined) company.udyamNumber = String(payload.udyamNumber).trim();
    if (payload.iecNumber !== undefined) company.iecNumber = String(payload.iecNumber).trim();
    if (payload.msmeRegistered !== undefined) company.msmeRegistered = Boolean(payload.msmeRegistered);
    if (payload.gstRegistered !== undefined) company.gstRegistered = Boolean(payload.gstRegistered !== false);
    if (payload.gstRegistrationType !== undefined) company.gstRegistrationType = String(payload.gstRegistrationType).trim();
    if (payload.defaultGST !== undefined) company.defaultGST = String(payload.defaultGST).trim();
    if (payload.registeredAddress) company.registeredAddress = payload.registeredAddress;
    if (payload.communicationAddress) company.communicationAddress = payload.communicationAddress;
    if (payload.contacts) company.contacts = payload.contacts;
    if (payload.bank) company.bank = payload.bank;
    if (payload.operations) company.operations = payload.operations;
    if (payload.numbering) company.numbering = payload.numbering;
    if (payload.sharing) company.sharing = payload.sharing;
    if (Array.isArray(payload.locations)) company.locations = payload.locations;
    if (Array.isArray(payload.documents)) company.documents = payload.documents;
    if (payload.status) company.status = normalizeStatus(payload.status);

    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company updated successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update company.', error.statusCode || 500);
  }
};

const patchCompanyStatus = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company status update is unavailable.', 503);
  }

  try {
    const { status } = req.body || {};
    const normalizedStatus = normalizeStatus(status);

    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    company.status = normalizedStatus;
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company status updated successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update company status.', error.statusCode || 500);
  }
};

const deleteCompany = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company deletion is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    company.status = 'inactive';
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company deactivated successfully. This is a safe soft-delete to preserve references.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to deactivate company.', error.statusCode || 500);
  }
};

const addCompanyLocation = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company location update is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    const location = req.body || {};
    company.locations = Array.isArray(company.locations) ? company.locations : [];
    company.locations.push({
      ...location,
      id: location.id || `LOC-${Date.now()}`,
      status: location.status || 'Active',
      primary: Boolean(location.primary),
    });
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company location added successfully.', sanitizeCompany(company), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to add company location.', error.statusCode || 500);
  }
};

const updateCompanyLocation = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company location update is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    const { locationId } = req.params;
    const index = company.locations.findIndex((location) => String(location.id) === String(locationId));
    if (index === -1) {
      return sendError(res, 'Company location not found.', 404);
    }

    company.locations[index] = { ...company.locations[index].toObject ? company.locations[index].toObject() : company.locations[index], ...req.body, id: locationId };
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company location updated successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update company location.', error.statusCode || 500);
  }
};

const deleteCompanyLocation = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company location removal is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    company.locations = company.locations.filter((location) => String(location.id) !== String(req.params.locationId));
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company location removed successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to remove company location.', error.statusCode || 500);
  }
};

const addCompanyDocument = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company document update is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    const document = req.body || {};
    company.documents = Array.isArray(company.documents) ? company.documents : [];
    company.documents.push({
      ...document,
      id: document.id || `DOC-${Date.now()}`,
      status: document.status || 'Available',
      ready: Boolean(document.ready),
    });
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company document added successfully.', sanitizeCompany(company), 201);
  } catch (error) {
    return sendError(res, error.message || 'Unable to add company document.', error.statusCode || 500);
  }
};

const updateCompanyDocument = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company document update is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    const { documentId } = req.params;
    const index = company.documents.findIndex((document) => String(document.id) === String(documentId));
    if (index === -1) {
      return sendError(res, 'Company document not found.', 404);
    }

    company.documents[index] = { ...company.documents[index].toObject ? company.documents[index].toObject() : company.documents[index], ...req.body, id: documentId };
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company document updated successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to update company document.', error.statusCode || 500);
  }
};

const deleteCompanyDocument = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return sendError(res, 'MongoDB is not connected. Company document removal is unavailable.', 503);
  }

  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return sendError(res, 'Company not found.', 404);
    }

    company.documents = company.documents.filter((document) => String(document.id) !== String(req.params.documentId));
    company.lastUpdated = new Date();
    await company.save();

    return sendSuccess(res, 'Company document removed successfully.', sanitizeCompany(company), 200);
  } catch (error) {
    return sendError(res, error.message || 'Unable to remove company document.', error.statusCode || 500);
  }
};

module.exports = {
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
};
