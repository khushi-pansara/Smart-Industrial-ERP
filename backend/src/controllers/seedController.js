const User = require("../models/User");
const Product = require("../models/Product");
const Customer = require("../models/Customer");
const Order = require("../models/Order");
const ProductionOrder = require("../models/ProductionOrder");
const Dispatch = require("../models/Dispatch");
const Machine = require("../models/Machine");
const Counter = require("../models/Counter");
const generateSequenceNo = require("../utils/generateSequenceNo");

/**
 * POST /api/seed
 * Seed the database with initial data for development/testing.
 * ONLY runs in development mode.
 *
 * Creates:
 *   - 1 Admin user (admin / Admin@123)
 *   - 10 products
 *   - 5 customers
 *   - 6 orders (various statuses)
 *   - 3 production orders
 *   - 3 dispatches
 *   - 6 machines
 */
const seedDatabase = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === "production") {
      return res.status(403).json({
        success: false,
        message: "Seeding is not allowed in production.",
      });
    }

    // ── Clear existing data ───────────────────────────────────────
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Customer.deleteMany({}),
      Order.deleteMany({}),
      ProductionOrder.deleteMany({}),
      Dispatch.deleteMany({}),
      Machine.deleteMany({}),
      Counter.deleteMany({}),
    ]);

    // ── Create Admin User ─────────────────────────────────────────
    const admin = await User.create({
      fullName: "Admin",
      username: "admin",
      email: "admin@cppl.com",
      password: "Admin@123",
      role: "Admin",
      companyCode: "CPPL0104",
      phone: "+91 98765 43210",
    });

    // ── Create Products ───────────────────────────────────────────
    const productData = [
      { name: "PP Rod", hsn: "3916" },
      { name: "HDPE Rod", hsn: "3916" },
      { name: "Nylon Rod", hsn: "3916" },
      { name: "Darlin Rod", hsn: "3916" },
      { name: "Teflon Rod", hsn: "3916" },
      { name: "UHMW Rod", hsn: "3916" },
      { name: "Cast Nylon Round Rod", hsn: "3916" },
      { name: "PP Sheet", hsn: "3920" },
      { name: "HDPE Sheet", hsn: "3920" },
      { name: "Teflon Sheet", hsn: "3920" },
    ];

    const products = await Product.insertMany(
      productData.map((p) => ({ ...p, createdBy: admin._id }))
    );

    // ── Create Customers ──────────────────────────────────────────
    const customerData = [
      {
        customerName: "Sharma Industries",
        customerCode: "CUST-001",
        contactPerson: "Ravi Sharma",
        phone: "+91 98000 11111",
        email: "ravi@sharmaindustries.com",
        billingAddress: "23 Industrial Area, Ahmedabad, Gujarat",
        shippingAddress: "23 Industrial Area, Ahmedabad, Gujarat",
      },
      {
        customerName: "Narmada Traders",
        customerCode: "CUST-002",
        contactPerson: "Amit Patel",
        phone: "+91 98000 22222",
        email: "amit@narmadatraders.com",
        billingAddress: "45 Trade Park, Surat, Gujarat",
        shippingAddress: "45 Trade Park, Surat, Gujarat",
      },
      {
        customerName: "Kohinoor Corp.",
        customerCode: "CUST-003",
        contactPerson: "Suresh Mehta",
        phone: "+91 98000 33333",
        email: "suresh@kohinoorcorp.com",
        billingAddress: "78 Business Hub, Vadodara, Gujarat",
        shippingAddress: "78 Business Hub, Vadodara, Gujarat",
      },
      {
        customerName: "ABC Plastics",
        customerCode: "CUST-004",
        contactPerson: "Kiran Shah",
        phone: "+91 98000 44444",
        email: "kiran@abcplastics.com",
        billingAddress: "12 Plastic Zone, Rajkot, Gujarat",
        shippingAddress: "12 Plastic Zone, Rajkot, Gujarat",
      },
      {
        customerName: "Prime Polymer",
        customerCode: "CUST-005",
        contactPerson: "Dinesh Joshi",
        phone: "+91 98000 55555",
        email: "dinesh@primepolymer.com",
        billingAddress: "56 Polymer Street, Gandhinagar, Gujarat",
        shippingAddress: "56 Polymer Street, Gandhinagar, Gujarat",
      },
    ];

    const customers = await Customer.insertMany(
      customerData.map((c) => ({ ...c, createdBy: admin._id }))
    );

    // Helper to build customer snapshot
    const snap = (c) => ({
      customerName: c.customerName,
      customerCode: c.customerCode,
      contactPerson: c.contactPerson,
      phone: c.phone,
      email: c.email,
      billingAddress: c.billingAddress,
      shippingAddress: c.shippingAddress,
    });

    // ── Create Orders ─────────────────────────────────────────────
    const orderDefs = [
      {
        customer: customers[0],
        status: "In Production",
        priority: "Critical",
        deliveryDate: new Date(Date.now() + 1 * 86400000),
        salesPerson: "A. Patel",
        items: [{ product: products[0], qty: 5200, unit: "KG", rate: 180 }],
      },
      {
        customer: customers[1],
        status: "Confirmed",
        priority: "Normal",
        deliveryDate: new Date(Date.now() + 2 * 86400000),
        salesPerson: "R. Shah",
        items: [{ product: products[8], qty: 3800, unit: "KG", rate: 200 }],
      },
      {
        customer: customers[2],
        status: "Pending",
        priority: "High",
        deliveryDate: new Date(Date.now() + 3 * 86400000),
        salesPerson: "A. Patel",
        items: [{ product: products[2], qty: 2500, unit: "KG", rate: 320 }],
      },
      {
        customer: customers[3],
        status: "Ready",
        priority: "Urgent",
        deliveryDate: new Date(Date.now() + 1 * 86400000),
        salesPerson: "K. Mehta",
        items: [{ product: products[7], qty: 4100, unit: "KG", rate: 165 }],
      },
      {
        customer: customers[4],
        status: "Delayed",
        priority: "Normal",
        deliveryDate: new Date(Date.now() - 1 * 86400000),
        salesPerson: "R. Shah",
        items: [{ product: products[1], qty: 6400, unit: "KG", rate: 190 }],
      },
      {
        customer: customers[0],
        status: "Delivered",
        priority: "High",
        deliveryDate: new Date(Date.now() - 5 * 86400000),
        salesPerson: "A. Patel",
        items: [{ product: products[4], qty: 1700, unit: "KG", rate: 850 }],
      },
    ];

    const createdOrders = [];
    for (const def of orderDefs) {
      const orderNo = await generateSequenceNo("ORD", "order");
      const items = def.items.map((i) => ({
        product: i.product._id,
        productName: i.product.name,
        hsn: i.product.hsn,
        specification: "",
        quantity: i.qty,
        unit: i.unit,
        rate: i.rate,
      }));

      const order = await Order.create({
        orderNo,
        customer: def.customer._id,
        customerSnapshot: snap(def.customer),
        orderDate: new Date(Date.now() - Math.random() * 10 * 86400000),
        deliveryDate: def.deliveryDate,
        priority: def.priority,
        paymentTerms: "30 Days",
        salesPerson: def.salesPerson,
        status: def.status,
        items,
        gstPercent: 18,
        createdBy: admin._id,
      });
      createdOrders.push(order);
    }

    // ── Create Machines ───────────────────────────────────────────
    const machineData = [
      { name: "Machine 04", status: "Running", currentProduct: "PP Rod 50mm", progress: 82 },
      { name: "Machine 07", status: "Running", currentProduct: "HDPE Rod 75mm", progress: 61 },
      { name: "Machine 09", status: "Running", currentProduct: "Teflon Rod 30mm", progress: 94 },
      { name: "Machine 11", status: "Running", currentProduct: "HDPE Rod 75mm", progress: 48 },
      { name: "Machine 12", status: "Maintenance", currentProduct: "", progress: 0 },
      { name: "Machine 15", status: "Running", currentProduct: "Nylon Rod 40mm", progress: 37 },
    ];

    const machines = await Machine.insertMany(machineData);

    // ── Create Production Orders ──────────────────────────────────
    const prodDefs = [
      {
        order: createdOrders[0],
        product: "PP Rod",
        hsn: "3916",
        specification: "50mm",
        quantity: "5200 KG",
        machine: "Machine 04",
        shift: "Shift A",
        priority: "Critical",
        status: "In Production",
        progress: 82,
        plannedCompletion: new Date(Date.now() + 1 * 86400000),
      },
      {
        order: createdOrders[1],
        product: "HDPE Sheet",
        hsn: "3920",
        specification: "10mm",
        quantity: "3800 KG",
        machine: "Machine 07",
        shift: "Shift B",
        priority: "Urgent",
        status: "In Production",
        progress: 61,
        plannedCompletion: new Date(Date.now() + 2 * 86400000),
      },
      {
        order: createdOrders[2],
        product: "Nylon Rod",
        hsn: "3916",
        specification: "40mm",
        quantity: "2500 KG",
        machine: "Machine 15",
        shift: "Shift A",
        priority: "High",
        status: "Scheduled",
        progress: 0,
        plannedCompletion: new Date(Date.now() + 3 * 86400000),
      },
    ];

    for (const def of prodDefs) {
      const prodNo = await generateSequenceNo("PROD", "production");
      await ProductionOrder.create({
        productionOrderNo: prodNo,
        order: def.order._id,
        salesOrderNo: def.order.orderNo,
        customer: def.order.customerSnapshot?.customerName || "",
        product: def.product,
        hsn: def.hsn,
        specification: def.specification,
        quantity: def.quantity,
        machine: def.machine,
        shift: def.shift,
        priority: def.priority,
        status: def.status,
        progress: def.progress,
        plannedCompletion: def.plannedCompletion,
        createdBy: admin._id,
      });
    }

    // ── Create Dispatches ─────────────────────────────────────────
    const dispatchDefs = [
      {
        order: createdOrders[3],
        transporter: "Shree Roadways",
        vehicleNo: "GJ06AB4321",
        trackingNo: "LR-58421",
        dispatchDate: new Date(Date.now() - 1 * 86400000),
        expectedDelivery: new Date(Date.now() + 1 * 86400000),
        status: "In Transit",
        podStatus: "Pending",
        priority: "Urgent",
      },
      {
        order: createdOrders[5],
        transporter: "Patel Logistics",
        vehicleNo: "GJ06CD7290",
        trackingNo: "LR-58412",
        dispatchDate: new Date(Date.now() - 7 * 86400000),
        expectedDelivery: new Date(Date.now() - 5 * 86400000),
        status: "Delivered",
        podStatus: "Received",
        priority: "High",
      },
    ];

    for (const def of dispatchDefs) {
      const dspNo = await generateSequenceNo("DSP", "dispatch");
      await Dispatch.create({
        dispatchNo: dspNo,
        order: def.order._id,
        orderNo: def.order.orderNo,
        customer: def.order.customerSnapshot?.customerName || "",
        product: def.order.items[0]?.productName || "",
        quantity: `${def.order.items[0]?.quantity} ${def.order.items[0]?.unit}`,
        transporter: def.transporter,
        vehicleNo: def.vehicleNo,
        trackingNo: def.trackingNo,
        dispatchDate: def.dispatchDate,
        expectedDelivery: def.expectedDelivery,
        status: def.status,
        podStatus: def.podStatus,
        priority: def.priority,
        createdBy: admin._id,
      });
    }

    res.status(200).json({
      success: true,
      message: "Database seeded successfully.",
      data: {
        adminCredentials: {
          username: "admin",
          password: "Admin@123",
        },
        counts: {
          users: 1,
          products: products.length,
          customers: customers.length,
          orders: createdOrders.length,
          productionOrders: prodDefs.length,
          dispatches: dispatchDefs.length,
          machines: machines.length,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { seedDatabase };
