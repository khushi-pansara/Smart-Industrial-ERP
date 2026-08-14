import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  FileText,
  PackagePlus,
  Plus,
  RefreshCcw,
  Save,
  ShoppingCart,
  Trash2,
  UserRound,
} from "lucide-react";

import "../../styles/orders/createOrder.css";

/* =========================================================
   DEFAULT PRODUCT MASTER DATA
   ========================================================= */

const defaultProducts = [
  {
    id: "prod-1",
    hsn: "391690",
    material: "Polypropylene",
    product: "PP Rod",
  },
  {
    id: "prod-2",
    hsn: "391690",
    material: "HDPE",
    product: "HDPE Rod",
  },
  {
    id: "prod-3",
    hsn: "392099",
    material: "Nylon",
    product: "Nylon Rod",
  },
  {
    id: "prod-4",
    hsn: "392099",
    material: "Darlin",
    product: "Darlin Rod",
  },
  {
    id: "prod-5",
    hsn: "391690",
    material: "PTFE",
    product: "Teflon Rod",
  },
  {
    id: "prod-6",
    hsn: "391690",
    material: "UHMW",
    product: "UHMW Rod",
  },
  {
    id: "prod-7",
    hsn: "392099",
    material: "Cast Nylon",
    product: "Cast Nylon Round Rod",
  },
  {
    id: "prod-8",
    hsn: "392099",
    material: "Polypropylene",
    product: "PP Sheet",
  },
  {
    id: "prod-9",
    hsn: "392099",
    material: "HDPE",
    product: "HDPE Sheet",
  },
  {
    id: "prod-10",
    hsn: "391690",
    material: "PTFE",
    product: "Teflon Sheet",
  },
];

/* =========================================================
   LOAD PRODUCT MASTER
   ========================================================= */

const getStoredProducts = () => {
  const stored = localStorage.getItem("plantauraProductMaster");

  if (!stored) {
    return defaultProducts;
  }

  try {
    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return defaultProducts;
    }

    return parsed.map((item, index) => ({
      id:
        item.id ||
        `prod-${Date.now()}-${index}-${Math.random()}`,
      hsn: item.hsn ?? "",
      material: item.material ?? "",
      product: item.product || item.name || "",
    }));
  } catch {
    return defaultProducts;
  }
};

/* =========================================================
   EMPTY ORDER ITEM
   ========================================================= */

const createEmptyItem = () => ({
  id: `${Date.now()}-${Math.random()}`,

  productId: "",
  product: "",
  material: "",
  hsn: "",

  dimensionType: "1 Dimension",
  dimensionUnit: "mm",

  dimensionValues: ["", "", ""],

  quantity: "",
  unit: "KG",
  rate: "",
});

/* =========================================================
   MAIN PAGE
   ========================================================= */

function CreateOrderPage() {
  const [customer, setCustomer] = useState({
    customerName: "",
    customerCode: "",
    contactPerson: "",
    phone: "",
    email: "",
    billingAddress: "",
    shippingAddress: "",
  });

  const [orderInfo, setOrderInfo] = useState({
    poNumber: "",

    orderDate: new Date().toISOString().split("T")[0],

    deliveryDate: "",
    priority: "Normal",
    paymentTerms: "30 Days",
    salesPerson: "",
    notes: "",
  });

  const [products, setProducts] = useState(getStoredProducts);

  const [newProduct, setNewProduct] = useState({
    hsn: "",
    material: "",
    product: "",
  });

  const [items, setItems] = useState([createEmptyItem()]);

  const [gstPercent, setGstPercent] = useState(18);

  const [message, setMessage] = useState(null);

  /* =========================================================
     CUSTOMER
     ========================================================= */

  const updateCustomer = (field, value) => {
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =========================================================
     ORDER INFO
     ========================================================= */

  const updateOrderInfo = (field, value) => {
    setOrderInfo((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =========================================================
     ORDER ITEM
     ========================================================= */

  const updateItem = (id, field, value) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  /* =========================================================
     HSN CHANGE

     HSN -> filters material/product.

     If only one matching combination exists,
     automatically select it.
     ========================================================= */

  const handleHsnChange = (itemId, value) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== itemId) {
          return item;
        }

        const selectedHsn = value;

        if (!selectedHsn) {
          return {
            ...item,
            hsn: "",
            material: "",
            product: "",
            productId: "",
          };
        }

        const matches = products.filter(
          (product) => product.hsn === selectedHsn
        );

        const uniqueMaterials = [
          ...new Set(
            matches
              .map((product) => product.material)
              .filter(Boolean)
          ),
        ];

        if (matches.length === 1) {
          return {
            ...item,
            hsn: selectedHsn,
            material: matches[0].material,
            product: matches[0].product,
            productId: matches[0].id,
          };
        }

        return {
          ...item,
          hsn: selectedHsn,

          material:
            uniqueMaterials.length === 1
              ? uniqueMaterials[0]
              : "",

          product: "",
          productId: "",
        };
      })
    );
  };

  /* =========================================================
     MATERIAL CHANGE

     Material filters Product.

     HSN remains part of filtering when already selected.
     ========================================================= */

  const handleMaterialChange = (itemId, value) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== itemId) {
          return item;
        }

        if (!value) {
          return {
            ...item,
            material: "",
            product: "",
            productId: "",
          };
        }

        let matches = products.filter(
          (product) => product.material === value
        );

        if (item.hsn) {
          matches = matches.filter(
            (product) => product.hsn === item.hsn
          );
        }

        if (matches.length === 1) {
          return {
            ...item,
            material: value,
            product: matches[0].product,
            productId: matches[0].id,
            hsn: matches[0].hsn,
          };
        }

        const possibleHsns = [
          ...new Set(
            matches
              .map((product) => product.hsn)
              .filter(Boolean)
          ),
        ];

        return {
          ...item,
          material: value,
          product: "",
          productId: "",

          hsn:
            item.hsn ||
            (possibleHsns.length === 1
              ? possibleHsns[0]
              : ""),
        };
      })
    );
  };

  /* =========================================================
     PRODUCT CHANGE

     Selecting Product automatically fills:
     Product Material
     HSN
     ========================================================= */

  const handleProductSelection = (itemId, productId) => {
    const selectedProduct = products.find(
      (product) => product.id === productId
    );

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId
          ? {
              ...item,

              productId: selectedProduct?.id || "",

              product: selectedProduct?.product || "",

              material: selectedProduct?.material || "",

              hsn: selectedProduct?.hsn || "",
            }
          : item
      )
    );
  };

  /* =========================================================
     ADD PRODUCT MASTER
     ========================================================= */

  const addProductToMaster = () => {
    const hsn = newProduct.hsn.trim();
    const material = newProduct.material.trim();
    const productName = newProduct.product.trim();

    if (!hsn || !material || !productName) {
      setMessage({
        type: "error",
        text: "Enter HSN, product material and product name before adding the product.",
      });

      return;
    }

    const duplicate = products.some(
      (product) =>
        product.hsn.toLowerCase() === hsn.toLowerCase() &&
        product.material.toLowerCase() ===
          material.toLowerCase() &&
        product.product.toLowerCase() ===
          productName.toLowerCase()
    );

    if (duplicate) {
      setMessage({
        type: "error",
        text: "This HSN, material and product combination already exists.",
      });

      return;
    }

    const product = {
      id: `prod-${Date.now()}`,
      hsn,
      material,
      product: productName,
    };

    const updatedProducts = [...products, product];

    setProducts(updatedProducts);

    localStorage.setItem(
      "plantauraProductMaster",
      JSON.stringify(updatedProducts)
    );

    setNewProduct({
      hsn: "",
      material: "",
      product: "",
    });

    setMessage({
      type: "success",
      text: `${productName} added to Product Master.`,
    });
  };

  /* =========================================================
     ADD / REMOVE ITEM
     ========================================================= */

  const addItem = () => {
    setItems((currentItems) => [
      ...currentItems,
      createEmptyItem(),
    ]);
  };

  const removeItem = (id) => {
    if (items.length === 1) {
      return;
    }

    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };

  /* =========================================================
     CALCULATIONS
     ========================================================= */

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => {
      const quantity = Number(item.quantity) || 0;
      const rate = Number(item.rate) || 0;

      return total + quantity * rate;
    }, 0);
  }, [items]);

  const gstAmount = useMemo(() => {
    return subtotal * (gstPercent / 100);
  }, [subtotal, gstPercent]);

  const grandTotal = subtotal + gstAmount;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  /* =========================================================
     VALIDATION
     ========================================================= */

  const validateOrder = () => {
    if (!customer.customerName.trim()) {
      setMessage({
        type: "error",
        text: "Customer name is required.",
      });

      return false;
    }

    if (!orderInfo.deliveryDate) {
      setMessage({
        type: "error",
        text: "Delivery date is required.",
      });

      return false;
    }

    const validItems = items.every(
      (item) =>
        item.hsn &&
        item.material &&
        item.product.trim() &&
        Number(item.quantity) > 0 &&
        Number(item.rate) >= 0
    );

    if (!validItems) {
      setMessage({
        type: "error",
        text: "Complete HSN, product material, product, quantity and rate for every order item.",
      });

      return false;
    }

    return true;
  };

  /* =========================================================
     PAYLOAD
     ========================================================= */

  const buildOrderPayload = (status) => ({
    id: `ORD-${Date.now()}`,

    status,

    customer,

    orderInfo,

    items,

    gstPercent,

    subtotal,

    gstAmount,

    grandTotal,

    createdAt: new Date().toISOString(),
  });

  /* =========================================================
     SAVE DRAFT
     ========================================================= */

  const handleSaveDraft = () => {
    const draft = buildOrderPayload("Draft");

    localStorage.setItem(
      "plantauraOrderDraft",
      JSON.stringify(draft)
    );

    setMessage({
      type: "success",
      text: "Order draft saved successfully.",
    });
  };

  /* =========================================================
     CONFIRM ORDER
     ========================================================= */

  const handleCreateOrder = () => {
    if (!validateOrder()) {
      return;
    }

    const newOrder = buildOrderPayload("Confirmed");

    let existingOrders = [];

    try {
      existingOrders = JSON.parse(
        localStorage.getItem("plantauraOrders") || "[]"
      );

      if (!Array.isArray(existingOrders)) {
        existingOrders = [];
      }
    } catch {
      existingOrders = [];
    }

    localStorage.setItem(
      "plantauraOrders",
      JSON.stringify([newOrder, ...existingOrders])
    );

    localStorage.removeItem("plantauraOrderDraft");

    setMessage({
      type: "success",
      text: "Order confirmed successfully. Backend integration will later store this order in the central database.",
    });
  };

  /* =========================================================
     RESET
     ========================================================= */

  const handleReset = () => {
    setCustomer({
      customerName: "",
      customerCode: "",
      contactPerson: "",
      phone: "",
      email: "",
      billingAddress: "",
      shippingAddress: "",
    });

    setOrderInfo({
      poNumber: "",
      orderDate: new Date().toISOString().split("T")[0],
      deliveryDate: "",
      priority: "Normal",
      paymentTerms: "30 Days",
      salesPerson: "",
      notes: "",
    });

    setItems([createEmptyItem()]);

    setGstPercent(18);

    setMessage(null);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <div className="create-order-page">
      {/* ================= HEADER ================= */}

      <section className="create-order-header">
        <div>
          <p className="create-order-eyebrow">Orders</p>

          <h1>Create Order</h1>

          <p>
            Create a complete customer order with product,
            commercial and delivery details.
          </p>
        </div>

        <div className="create-order-header-actions">
          <button
            type="button"
            className="create-order-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="create-order-secondary-button"
            onClick={handleSaveDraft}
          >
            <Save size={16} />
            Save Draft
          </button>

          <button
            type="button"
            className="create-order-primary-button"
            onClick={handleCreateOrder}
          >
            <CheckCircle2 size={16} />
            Confirm Order
          </button>
        </div>
      </section>

      {/* ================= MESSAGE ================= */}

      {message && (
        <div
          className={`create-order-message ${message.type}`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertTriangle size={18} />
          )}

          <span>{message.text}</span>
        </div>
      )}

      {/* ================= PAGE GRID ================= */}

      <section className="create-order-grid">
        <div className="create-order-main-column">
          {/* ================= CUSTOMER ================= */}

          <section className="create-order-card">
            <CardHeader
              icon={<UserRound size={19} />}
              title="Customer Information"
              description="Customer and delivery contact details."
            />

            <div className="create-order-form-grid">
              <Field label="Customer Name" required>
                <input
                  type="text"
                  value={customer.customerName}
                  onChange={(event) =>
                    updateCustomer(
                      "customerName",
                      event.target.value
                    )
                  }
                  placeholder="Enter customer name"
                />
              </Field>

              <Field label="Customer Code">
                <input
                  type="text"
                  value={customer.customerCode}
                  onChange={(event) =>
                    updateCustomer(
                      "customerCode",
                      event.target.value
                    )
                  }
                  placeholder="Example: CUST-001"
                />
              </Field>

              <Field label="Contact Person">
                <input
                  type="text"
                  value={customer.contactPerson}
                  onChange={(event) =>
                    updateCustomer(
                      "contactPerson",
                      event.target.value
                    )
                  }
                  placeholder="Contact person"
                />
              </Field>

              <Field label="Phone">
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(event) =>
                    updateCustomer(
                      "phone",
                      event.target.value
                    )
                  }
                  placeholder="+91 XXXXX XXXXX"
                />
              </Field>

              <Field label="Email">
                <input
                  type="email"
                  value={customer.email}
                  onChange={(event) =>
                    updateCustomer(
                      "email",
                      event.target.value
                    )
                  }
                  placeholder="customer@company.com"
                />
              </Field>

              <Field label="Billing Address">
                <input
                  type="text"
                  value={customer.billingAddress}
                  onChange={(event) =>
                    updateCustomer(
                      "billingAddress",
                      event.target.value
                    )
                  }
                  placeholder="Billing address"
                />
              </Field>

              <Field label="Shipping Address" full>
                <textarea
                  value={customer.shippingAddress}
                  onChange={(event) =>
                    updateCustomer(
                      "shippingAddress",
                      event.target.value
                    )
                  }
                  placeholder="Complete delivery address"
                />
              </Field>
            </div>
          </section>

          {/* ================= ORDER INFORMATION ================= */}

          <section className="create-order-card">
            <CardHeader
              icon={<FileText size={19} />}
              title="Order Information"
              description="PO, dates, priority and commercial terms."
            />

            <div className="create-order-form-grid">
              <Field label="Customer PO Number">
                <input
                  type="text"
                  value={orderInfo.poNumber}
                  onChange={(event) =>
                    updateOrderInfo(
                      "poNumber",
                      event.target.value
                    )
                  }
                  placeholder="Customer PO reference"
                />
              </Field>

              <Field label="Order Date">
                <input
                  type="date"
                  value={orderInfo.orderDate}
                  onChange={(event) =>
                    updateOrderInfo(
                      "orderDate",
                      event.target.value
                    )
                  }
                />
              </Field>

              <Field label="Delivery Date" required>
                <input
                  type="date"
                  value={orderInfo.deliveryDate}
                  onChange={(event) =>
                    updateOrderInfo(
                      "deliveryDate",
                      event.target.value
                    )
                  }
                />
              </Field>

              <Field label="Priority">
                <select
                  value={orderInfo.priority}
                  onChange={(event) =>
                    updateOrderInfo(
                      "priority",
                      event.target.value
                    )
                  }
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Critical">Critical</option>
                </select>
              </Field>

              <Field label="Payment Terms">
                <select
                  value={orderInfo.paymentTerms}
                  onChange={(event) =>
                    updateOrderInfo(
                      "paymentTerms",
                      event.target.value
                    )
                  }
                >
                  <option value="Advance">Advance</option>
                  <option value="7 Days">7 Days</option>
                  <option value="15 Days">15 Days</option>
                  <option value="30 Days">30 Days</option>
                  <option value="45 Days">45 Days</option>
                  <option value="60 Days">60 Days</option>
                </select>
              </Field>

              <Field label="Sales Person">
                <input
                  type="text"
                  value={orderInfo.salesPerson}
                  onChange={(event) =>
                    updateOrderInfo(
                      "salesPerson",
                      event.target.value
                    )
                  }
                  placeholder="Assigned sales person"
                />
              </Field>
            </div>
          </section>

          {/* ================= PRODUCT MASTER ================= */}

          <section className="create-order-card">
            <CardHeader
              icon={<PackagePlus size={19} />}
              title="Product Master"
              description="Add your client's HSN, material and product combinations."
            />

            <div className="create-order-product-master">
              <div>
                <label>HSN Code</label>

                <input
                  type="text"
                  value={newProduct.hsn}
                  onChange={(event) =>
                    setNewProduct((current) => ({
                      ...current,
                      hsn: event.target.value,
                    }))
                  }
                  placeholder="Enter HSN code"
                />
              </div>

              <div>
                <label>Product Material</label>

                <input
                  type="text"
                  value={newProduct.material}
                  onChange={(event) =>
                    setNewProduct((current) => ({
                      ...current,
                      material: event.target.value,
                    }))
                  }
                  placeholder="Enter material"
                />
              </div>

              <div>
                <label>Product</label>

                <input
                  type="text"
                  value={newProduct.product}
                  onChange={(event) =>
                    setNewProduct((current) => ({
                      ...current,
                      product: event.target.value,
                    }))
                  }
                  placeholder="Enter product name"
                />
              </div>

              <button
                type="button"
                onClick={addProductToMaster}
              >
                <Plus size={15} />
                Add Product
              </button>
            </div>

            <p className="create-order-product-master-note">
              Products added here are saved locally for this
              frontend prototype. Later they will come from the
              client's Product Master in the database.
            </p>
          </section>

          {/* ================= ORDER ITEMS ================= */}

          <section className="create-order-card">
            <div className="create-order-products-header">
              <CardHeader
                icon={<ShoppingCart size={19} />}
                title="Order Items"
                description="Products, HSN, dimensions, quantity and rate."
              />

              <button
                type="button"
                className="create-order-add-item"
                onClick={addItem}
              >
                <Plus size={15} />
                Add Item
              </button>
            </div>

            <div className="create-order-items">
              {items.map((item, index) => (
                <OrderItem
                  key={item.id}
                  item={item}
                  index={index}
                  products={products}
                  canRemove={items.length > 1}
                  updateItem={updateItem}
                  handleHsnChange={handleHsnChange}
                  handleMaterialChange={handleMaterialChange}
                  handleProductSelection={
                    handleProductSelection
                  }
                  removeItem={removeItem}
                  formatCurrency={formatCurrency}
                />
              ))}
            </div>
          </section>

          {/* ================= ORDER NOTES ================= */}

          <section className="create-order-card">
            <CardHeader
              icon={<FileText size={19} />}
              title="Order Notes"
              description="Internal or customer-specific instructions."
            />

            <textarea
              className="create-order-notes"
              value={orderInfo.notes}
              onChange={(event) =>
                updateOrderInfo(
                  "notes",
                  event.target.value
                )
              }
              placeholder="Special instructions, packing requirements, quality notes, delivery instructions..."
            />
          </section>

          {/* ================= BOTTOM ACTIONS ================= */}

          <div className="create-order-bottom-actions">
            <button
              type="button"
              className="create-order-bottom-draft"
              onClick={handleSaveDraft}
            >
              <Save size={16} />
              Save Draft
            </button>

            <button
              type="button"
              className="create-order-bottom-confirm"
              onClick={handleCreateOrder}
            >
              <CheckCircle2 size={16} />
              Confirm Order
            </button>
          </div>
        </div>

        {/* ================= SIDE COLUMN ================= */}

        <aside className="create-order-side-column">
          <section className="create-order-card create-order-summary">
            <CardHeader
              icon={<ShoppingCart size={19} />}
              title="Order Summary"
              description="Calculated order value."
            />

            <SummaryRow
              label="Items"
              value={String(items.length)}
            />

            <SummaryRow
              label="Subtotal"
              value={formatCurrency(subtotal)}
            />

            <div className="create-order-tax-row">
              <span>GST</span>

              <div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={gstPercent}
                  onChange={(event) =>
                    setGstPercent(
                      Number(event.target.value)
                    )
                  }
                />

                <span>%</span>
              </div>
            </div>

            <SummaryRow
              label="GST Amount"
              value={formatCurrency(gstAmount)}
            />

            <div className="create-order-total-row">
              <span>Grand Total</span>

              <strong>
                {formatCurrency(grandTotal)}
              </strong>
            </div>
          </section>

          <section className="create-order-card create-order-delivery-summary">
            <CardHeader
              icon={<CalendarDays size={19} />}
              title="Delivery"
              description="Order fulfilment information."
            />

            <SummaryDetail
              label="Priority"
              value={orderInfo.priority}
            />

            <SummaryDetail
              label="Order Date"
              value={
                orderInfo.orderDate || "Not selected"
              }
            />

            <SummaryDetail
              label="Delivery Date"
              value={
                orderInfo.deliveryDate || "Not selected"
              }
            />

            <SummaryDetail
              label="Payment"
              value={orderInfo.paymentTerms}
            />
          </section>

          <button
            type="button"
            className="create-order-reset-button"
            onClick={handleReset}
          >
            Reset Form
          </button>
        </aside>
      </section>
    </div>
  );
}

/* =========================================================
   CARD HEADER
   ========================================================= */

function CardHeader({
  icon,
  title,
  description,
}) {
  return (
    <div className="create-order-card-header">
      <div className="create-order-card-icon">
        {icon}
      </div>

      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

/* =========================================================
   FIELD
   ========================================================= */

function Field({
  label,
  required,
  full,
  children,
}) {
  return (
    <label
      className={`create-order-field ${
        full ? "full" : ""
      }`}
    >
      <span>
        {label}

        {required && <strong>*</strong>}
      </span>

      {children}
    </label>
  );
}

/* =========================================================
   ORDER ITEM
   ========================================================= */

function OrderItem({
  item,
  index,
  products,
  canRemove,
  updateItem,
  handleProductSelection,
  handleHsnChange,
  handleMaterialChange,
  removeItem,
  formatCurrency,
}) {
  const amount =
    (Number(item.quantity) || 0) *
    (Number(item.rate) || 0);

  /* HSN OPTIONS */

  const hsnOptions = [
    ...new Set(
      products
        .map((product) => product.hsn)
        .filter(Boolean)
    ),
  ];

  /* MATERIAL OPTIONS */

  const materialOptions = [
    ...new Set(
      products
        .filter((product) => {
          if (
            item.hsn &&
            product.hsn !== item.hsn
          ) {
            return false;
          }

          return true;
        })
        .map((product) => product.material)
        .filter(Boolean)
    ),
  ];

  /* PRODUCT OPTIONS */

  const productOptions = products.filter(
    (product) => {
      if (
        item.hsn &&
        product.hsn !== item.hsn
      ) {
        return false;
      }

      if (
        item.material &&
        product.material !== item.material
      ) {
        return false;
      }

      return true;
    }
  );

  const dimensionCount = Number(
    item.dimensionType.split(" ")[0]
  );

  const dimensionLabels =
    dimensionCount === 1
      ? ["Dimension"]
      : ["Length", "Width", "Height"].slice(
          0,
          dimensionCount
        );

  const updateDimension = (dimensionIndex, value) => {
    const newDimensions = [
      ...item.dimensionValues,
    ];

    newDimensions[dimensionIndex] = value;

    updateItem(
      item.id,
      "dimensionValues",
      newDimensions
    );
  };

  return (
    <div className="create-order-item">
      {/* ITEM NUMBER */}

      <div className="create-order-item-number">
        {index + 1}
      </div>

      {/* CONTENT */}

      <div className="create-order-item-content">
        {/* ================= TOP ROW ================= */}

        <div className="create-order-item-top-row">
          <div className="create-order-item-field">
            <label>
              HSN Code <span>*</span>
            </label>

            <select
              value={item.hsn}
              onChange={(event) =>
                handleHsnChange(
                  item.id,
                  event.target.value
                )
              }
            >
              <option value="">
                Select HSN code
              </option>

              {hsnOptions.map((hsn) => (
                <option key={hsn} value={hsn}>
                  {hsn}
                </option>
              ))}
            </select>
          </div>

          <div className="create-order-item-field">
            <label>
              Product Material <span>*</span>
            </label>

            <select
              value={item.material}
              onChange={(event) =>
                handleMaterialChange(
                  item.id,
                  event.target.value
                )
              }
            >
              <option value="">
                Select material
              </option>

              {materialOptions.map(
                (material) => (
                  <option
                    key={material}
                    value={material}
                  >
                    {material}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="create-order-item-field create-order-product-field">
            <label>
              Product <span>*</span>
            </label>

            <select
              value={item.productId}
              onChange={(event) =>
                handleProductSelection(
                  item.id,
                  event.target.value
                )
              }
              title={item.product || "Select product"}
            >
              <option value="">
                Select product
              </option>

              {productOptions.map(
                (product) => (
                  <option
                    key={product.id}
                    value={product.id}
                  >
                    {product.product}
                  </option>
                )
              )}
            </select>
          </div>

          <button
            type="button"
            className="create-order-remove-item"
            disabled={!canRemove}
            onClick={() =>
              removeItem(item.id)
            }
            aria-label={`Remove item ${index + 1}`}
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* ================= BOTTOM ROW ================= */}

        <div className="create-order-item-bottom-row">
          {/* DIMENSION TYPE */}

          <div className="create-order-item-field create-order-dimension-type">
            <label>
              Dimension Type <span>*</span>
            </label>

            <select
              value={item.dimensionType}
              onChange={(event) => {
                updateItem(
                  item.id,
                  "dimensionType",
                  event.target.value
                );
              }}
            >
              <option value="1 Dimension">
                1 Dimension
              </option>

              <option value="2 Dimensions">
                2 Dimensions
              </option>

              <option value="3 Dimensions">
                3 Dimensions
              </option>
            </select>
          </div>

          {/* MEASUREMENT UNIT */}

          <div className="create-order-item-field create-order-measurement-unit">
            <label>
              Measurement Unit <span>*</span>
            </label>

            <select
              value={item.dimensionUnit}
              onChange={(event) =>
                updateItem(
                  item.id,
                  "dimensionUnit",
                  event.target.value
                )
              }
            >
              <option value="mm">mm</option>
              <option value="cm">cm</option>
              <option value="m">m</option>
              <option value="in">in</option>
            </select>
          </div>

          {/* DIMENSIONS */}

          <div className="create-order-dimensions-section">
            <div className="create-order-dimensions-title">
              Dimensions ({item.dimensionUnit})
            </div>

            <div
              className={`create-order-dimension-inputs dimensions-${dimensionCount}`}
            >
              {dimensionLabels.map(
                (label, dimensionIndex) => (
                  <div
                    className="create-order-dimension-field"
                    key={`${item.id}-${label}`}
                  >
                    <label>{label}</label>

                    <input
                      type="number"
                      min="0"
                      value={
                        item.dimensionValues[
                          dimensionIndex
                        ]
                      }
                      onChange={(event) =>
                        updateDimension(
                          dimensionIndex,
                          event.target.value
                        )
                      }
                      placeholder={
                        dimensionIndex === 0
                          ? "e.g. 100"
                          : dimensionIndex === 1
                          ? "e.g. 50"
                          : "e.g. 20"
                      }
                    />
                  </div>
                )
              )}
            </div>
          </div>

          {/* QUANTITY */}

          <div className="create-order-item-field create-order-quantity-field">
            <label>
              Quantity <span>*</span>
            </label>

            <input
              type="number"
              min="0"
              value={item.quantity}
              onChange={(event) =>
                updateItem(
                  item.id,
                  "quantity",
                  event.target.value
                )
              }
              placeholder="0"
            />
          </div>

          {/* UNIT */}

          <div className="create-order-item-field create-order-unit-field">
            <label>
              Unit <span>*</span>
            </label>

            <select
              value={item.unit}
              onChange={(event) =>
                updateItem(
                  item.id,
                  "unit",
                  event.target.value
                )
              }
            >
              <option value="KG">KG</option>
              <option value="Nos">Nos</option>
            </select>
          </div>

          {/* RATE */}

          <div className="create-order-item-field create-order-rate-field">
            <label>
              Rate <span>*</span>
            </label>

            <input
              type="number"
              min="0"
              value={item.rate}
              onChange={(event) =>
                updateItem(
                  item.id,
                  "rate",
                  event.target.value
                )
              }
              placeholder="₹"
            />
          </div>

          {/* AMOUNT */}

          <div className="create-order-item-field create-order-amount-field">
            <label>Amount</label>

            <div className="create-order-amount-value">
              {formatCurrency(amount)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SUMMARY ROW
   ========================================================= */

function SummaryRow({
  label,
  value,
}) {
  return (
    <div className="create-order-summary-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

/* =========================================================
   SUMMARY DETAIL
   ========================================================= */

function SummaryDetail({
  label,
  value,
}) {
  return (
    <div className="create-order-detail-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default CreateOrderPage;