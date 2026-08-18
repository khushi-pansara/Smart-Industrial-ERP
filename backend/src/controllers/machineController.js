const Machine = require("../models/Machine");

/**
 * GET /api/machines
 * List all machines with status and current load.
 */
const getMachines = async (req, res, next) => {
  try {
    const machines = await Machine.find().sort({ name: 1 }).lean();

    res.status(200).json({
      success: true,
      count: machines.length,
      data: machines,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/machines/:id
 * Update machine status, current product, or progress.
 */
const updateMachine = async (req, res, next) => {
  try {
    const machine = await Machine.findById(req.params.id);

    if (!machine) {
      return res.status(404).json({
        success: false,
        message: "Machine not found.",
      });
    }

    const allowedFields = [
      "status",
      "currentProduct",
      "currentProductionOrder",
      "progress",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        machine[field] = req.body[field];
      }
    });

    await machine.save();

    res.status(200).json({
      success: true,
      message: "Machine updated.",
      data: machine,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMachines, updateMachine };
