const Product = require("../models/Product");

/**
 * GET /api/products
 * List all products. Used by the Create Order product dropdown.
 */
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/products
 * Add a new product to the Product Master.
 */
const createProduct = async (req, res, next) => {
  try {
    const { name, hsn } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required.",
      });
    }

    const product = await Product.create({
      name: name.trim(),
      hsn: (hsn || "").trim(),
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: `Product "${product.name}" added successfully.`,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/products/:id
 * Delete a product by ID.
 */
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProducts, createProduct, deleteProduct };
