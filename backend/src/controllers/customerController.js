const Customer = require("../models/Customer");

/**
 * GET /api/customers
 * List all customers. Used for autocomplete in order forms.
 */
const getCustomers = async (req, res, next) => {
  try {
    const { search } = req.query;

    let filter = {};
    if (search) {
      filter = {
        customerName: { $regex: search, $options: "i" },
      };
    }

    const customers = await Customer.find(filter).sort({ customerName: 1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/customers/:id
 * Get a single customer by ID.
 */
const getCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    res.status(200).json({ success: true, data: customer });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/customers
 * Create a new customer.
 */
const createCustomer = async (req, res, next) => {
  try {
    const {
      customerName,
      customerCode,
      contactPerson,
      phone,
      email,
      billingAddress,
      shippingAddress,
    } = req.body;

    if (!customerName || !customerName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Customer name is required.",
      });
    }

    const customer = await Customer.create({
      customerName: customerName.trim(),
      customerCode: customerCode?.trim() || "",
      contactPerson: contactPerson?.trim() || "",
      phone: phone?.trim() || "",
      email: email?.trim().toLowerCase() || "",
      billingAddress: billingAddress?.trim() || "",
      shippingAddress: shippingAddress?.trim() || "",
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Customer created.",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCustomers, getCustomer, createCustomer };
