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

import "../../styles/createOrder.css";

const defaultProducts = [
  {
    id: "prod-1",
    name: "PP Rod",
    hsn: "",
  },
  {
    id: "prod-2",
    name: "HDPE Rod",
    hsn: "",
  },
  {
    id: "prod-3",
    name: "Nylon Rod",
    hsn: "",
  },
  {
    id: "prod-4",
    name: "Darlin Rod",
    hsn: "",
  },
  {
    id: "prod-5",
    name: "Teflon Rod",
    hsn: "",
  },
  {
    id: "prod-6",
    name: "UHMW Rod",
    hsn: "",
  },
  {
    id: "prod-7",
    name: "Cast Nylon Round Rod",
    hsn: "",
  },
  {
    id: "prod-8",
    name: "PP Sheet",
    hsn: "",
  },
  {
    id: "prod-9",
    name: "HDPE Sheet",
    hsn: "",
  },
  {
    id: "prod-10",
    name: "Teflon Sheet",
    hsn: "",
  },
];

const getStoredProducts = () => {
  const stored = localStorage.getItem(
    "industryConnectProductMaster"
  );

  if (!stored) {
    return defaultProducts;
  }

  try {
    const parsed = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed
      : defaultProducts;
  } catch {
    return defaultProducts;
  }
};

const createEmptyItem = () => ({
  id: `${Date.now()}-${Math.random()}`,
  productId: "",
  product: "",
  hsn: "",
  specification: "",
  quantity: "",
  unit: "KG",
  rate: "",
});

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
    orderDate: new Date()
      .toISOString()
      .split("T")[0],

    deliveryDate: "",
    priority: "Normal",
    paymentTerms: "30 Days",
    salesPerson: "",
    notes: "",
  });

  const [products, setProducts] =
    useState(getStoredProducts);

  const [newProduct, setNewProduct] = useState({
    name: "",
    hsn: "",
  });

  const [items, setItems] = useState([
    createEmptyItem(),
  ]);

  const [gstPercent, setGstPercent] =
    useState(18);

  const [message, setMessage] = useState(null);

  const updateCustomer = (field, value) => {
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const updateOrderInfo = (field, value) => {
    setOrderInfo((current) => ({
      ...current,
      [field]: value,
    }));
  };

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

  const handleProductSelection = (
    itemId,
    productId
  ) => {
    const selectedProduct =
      products.find(
        (product) =>
          product.id === productId
      );

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId
          ? {
              ...item,
              productId:
                selectedProduct?.id || "",

              product:
                selectedProduct?.name || "",

              hsn:
                selectedProduct?.hsn || "",
            }
          : item
      )
    );
  };

  const addProductToMaster = () => {
    const productName =
      newProduct.name.trim();

    const hsn =
      newProduct.hsn.trim();

    if (!productName) {
      setMessage({
        type: "error",
        text:
          "Enter a product name before adding it.",
      });

      return;
    }

    const duplicate =
      products.some(
        (product) =>
          product.name
            .trim()
            .toLowerCase() ===
          productName.toLowerCase()
      );

    if (duplicate) {
      setMessage({
        type: "error",
        text:
          "This product already exists in the product list.",
      });

      return;
    }

    const product = {
      id: `prod-${Date.now()}`,
      name: productName,
      hsn,
    };

    const updatedProducts = [
      ...products,
      product,
    ];

    setProducts(updatedProducts);

    localStorage.setItem(
      "industryConnectProductMaster",
      JSON.stringify(updatedProducts)
    );

    setNewProduct({
      name: "",
      hsn: "",
    });

    setMessage({
      type: "success",
      text: `${productName} added to the product list.`,
    });
  };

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
      currentItems.filter(
        (item) => item.id !== id
      )
    );
  };

  const subtotal = useMemo(() => {
    return items.reduce(
      (total, item) => {
        const quantity =
          Number(item.quantity) || 0;

        const rate =
          Number(item.rate) || 0;

        return (
          total +
          quantity * rate
        );
      },
      0
    );
  }, [items]);

  const gstAmount = useMemo(() => {
    return (
      subtotal *
      (gstPercent / 100)
    );
  }, [subtotal, gstPercent]);

  const grandTotal =
    subtotal + gstAmount;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
      }
    ).format(value);
  };

  const validateOrder = () => {
    if (
      !customer.customerName.trim()
    ) {
      setMessage({
        type: "error",
        text:
          "Customer name is required.",
      });

      return false;
    }

    if (!orderInfo.deliveryDate) {
      setMessage({
        type: "error",
        text:
          "Delivery date is required.",
      });

      return false;
    }

    const validItems =
      items.every(
        (item) =>
          item.product.trim() &&
          Number(item.quantity) > 0 &&
          Number(item.rate) >= 0
      );

    if (!validItems) {
      setMessage({
        type: "error",
        text:
          "Complete product, quantity and rate for every order item.",
      });

      return false;
    }

    return true;
  };

  const buildOrderPayload = (
    status
  ) => ({
    id: `ORD-${Date.now()}`,
    status,
    customer,
    orderInfo,
    items,
    gstPercent,
    subtotal,
    gstAmount,
    grandTotal,
    createdAt:
      new Date().toISOString(),
  });

  const handleSaveDraft = () => {
    const draft =
      buildOrderPayload("Draft");

    localStorage.setItem(
      "industryConnectOrderDraft",
      JSON.stringify(draft)
    );

    setMessage({
      type: "success",
      text:
        "Order draft saved successfully.",
    });
  };

  const handleCreateOrder = () => {
    if (!validateOrder()) {
      return;
    }

    const newOrder =
      buildOrderPayload(
        "Confirmed"
      );

    const existingOrders =
      JSON.parse(
        localStorage.getItem(
          "industryConnectOrders"
        ) || "[]"
      );

    localStorage.setItem(
      "industryConnectOrders",
      JSON.stringify([
        newOrder,
        ...existingOrders,
      ])
    );

    localStorage.removeItem(
      "industryConnectOrderDraft"
    );

    setMessage({
      type: "success",
      text:
        "Order created successfully. Backend integration will later store this in the central database.",
    });
  };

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
      orderDate:
        new Date()
          .toISOString()
          .split("T")[0],

      deliveryDate: "",
      priority: "Normal",
      paymentTerms: "30 Days",
      salesPerson: "",
      notes: "",
    });

    setItems([
      createEmptyItem(),
    ]);

    setGstPercent(18);
    setMessage(null);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="create-order-page">
      <section className="create-order-header">
        <div>
          <p className="create-order-eyebrow">
            Orders
          </p>

          <h1>Create Order</h1>

          <p>
            Create a complete customer order
            with product, commercial and
            delivery details.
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
            <Plus size={16} />
            Create Order
          </button>
        </div>
      </section>

      {message && (
        <div
          className={`create-order-message ${message.type}`}
        >
          {message.type ===
          "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertTriangle size={18} />
          )}

          <span>
            {message.text}
          </span>
        </div>
      )}

      <section className="create-order-grid">
        <div className="create-order-main-column">
          <section className="create-order-card">
            <CardHeader
              icon={
                <UserRound size={19} />
              }
              title="Customer Information"
              description="Customer and delivery contact details."
            />

            <div className="create-order-form-grid">
              <Field
                label="Customer Name"
                required
              >
                <input
                  type="text"
                  value={
                    customer.customerName
                  }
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
                  value={
                    customer.customerCode
                  }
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
                  value={
                    customer.contactPerson
                  }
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
                  value={
                    customer.billingAddress
                  }
                  onChange={(event) =>
                    updateCustomer(
                      "billingAddress",
                      event.target.value
                    )
                  }
                  placeholder="Billing address"
                />
              </Field>

              <Field
                label="Shipping Address"
                full
              >
                <textarea
                  value={
                    customer.shippingAddress
                  }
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

          <section className="create-order-card">
            <CardHeader
              icon={
                <FileText size={19} />
              }
              title="Order Information"
              description="PO, dates, priority and commercial terms."
            />

            <div className="create-order-form-grid">
              <Field label="Customer PO Number">
                <input
                  type="text"
                  value={
                    orderInfo.poNumber
                  }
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
                  value={
                    orderInfo.orderDate
                  }
                  onChange={(event) =>
                    updateOrderInfo(
                      "orderDate",
                      event.target.value
                    )
                  }
                />
              </Field>

              <Field
                label="Delivery Date"
                required
              >
                <input
                  type="date"
                  value={
                    orderInfo.deliveryDate
                  }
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
                  value={
                    orderInfo.priority
                  }
                  onChange={(event) =>
                    updateOrderInfo(
                      "priority",
                      event.target.value
                    )
                  }
                >
                  <option>
                    Normal
                  </option>

                  <option>
                    High
                  </option>

                  <option>
                    Urgent
                  </option>

                  <option>
                    Critical
                  </option>
                </select>
              </Field>

              <Field label="Payment Terms">
                <select
                  value={
                    orderInfo.paymentTerms
                  }
                  onChange={(event) =>
                    updateOrderInfo(
                      "paymentTerms",
                      event.target.value
                    )
                  }
                >
                  <option>
                    Advance
                  </option>

                  <option>
                    7 Days
                  </option>

                  <option>
                    15 Days
                  </option>

                  <option>
                    30 Days
                  </option>

                  <option>
                    45 Days
                  </option>

                  <option>
                    60 Days
                  </option>
                </select>
              </Field>

              <Field label="Sales Person">
                <input
                  type="text"
                  value={
                    orderInfo.salesPerson
                  }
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

          <section className="create-order-card">
            <div className="create-order-products-header">
              <CardHeader
                icon={
                  <PackagePlus size={19} />
                }
                title="Product Master"
                description="Add your client's own products and HSN codes."
              />
            </div>

            <div className="create-order-product-master">
              <div>
                <label>
                  Product Name
                </label>

                <input
                  type="text"
                  value={
                    newProduct.name
                  }
                  onChange={(event) =>
                    setNewProduct(
                      (current) => ({
                        ...current,
                        name:
                          event.target.value,
                      })
                    )
                  }
                  placeholder="Example: PP Rod"
                />
              </div>

              <div>
                <label>
                  HSN Code
                </label>

                <input
                  type="text"
                  value={
                    newProduct.hsn
                  }
                  onChange={(event) =>
                    setNewProduct(
                      (current) => ({
                        ...current,
                        hsn:
                          event.target.value,
                      })
                    )
                  }
                  placeholder="Enter client's HSN code"
                />
              </div>

              <button
                type="button"
                onClick={
                  addProductToMaster
                }
              >
                <Plus size={15} />
                Add Product
              </button>
            </div>

            <p className="create-order-product-master-note">
              Products added here are saved
              locally for this frontend prototype.
              Later they will come from the
              client's Product Master in the
              database.
            </p>
          </section>

          <section className="create-order-card">
            <div className="create-order-products-header">
              <CardHeader
                icon={
                  <ShoppingCart size={19} />
                }
                title="Order Items"
                description="Products, HSN, specifications, quantity and rate."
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
              {items.map(
                (item, index) => (
                  <OrderItem
                    key={item.id}
                    item={item}
                    index={index}
                    products={products}
                    canRemove={
                      items.length > 1
                    }
                    updateItem={
                      updateItem
                    }
                    handleProductSelection={
                      handleProductSelection
                    }
                    removeItem={
                      removeItem
                    }
                    formatCurrency={
                      formatCurrency
                    }
                  />
                )
              )}
            </div>
          </section>

          <section className="create-order-card">
            <CardHeader
              icon={
                <FileText size={19} />
              }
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
        </div>

        <aside className="create-order-side-column">
          <section className="create-order-card create-order-summary">
            <CardHeader
              icon={
                <ShoppingCart size={19} />
              }
              title="Order Summary"
              description="Calculated order value."
            />

            <SummaryRow
              label="Items"
              value={String(
                items.length
              )}
            />

            <SummaryRow
              label="Subtotal"
              value={formatCurrency(
                subtotal
              )}
            />

            <div className="create-order-tax-row">
              <span>
                GST
              </span>

              <div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={
                    gstPercent
                  }
                  onChange={(event) =>
                    setGstPercent(
                      Number(
                        event.target.value
                      )
                    )
                  }
                />

                <span>%</span>
              </div>
            </div>

            <SummaryRow
              label="GST Amount"
              value={formatCurrency(
                gstAmount
              )}
            />

            <div className="create-order-total-row">
              <span>
                Grand Total
              </span>

              <strong>
                {formatCurrency(
                  grandTotal
                )}
              </strong>
            </div>
          </section>

          <section className="create-order-card create-order-delivery-summary">
            <CardHeader
              icon={
                <CalendarDays size={19} />
              }
              title="Delivery"
              description="Order fulfilment information."
            />

            <SummaryDetail
              label="Priority"
              value={
                orderInfo.priority
              }
            />

            <SummaryDetail
              label="Order Date"
              value={
                orderInfo.orderDate ||
                "Not selected"
              }
            />

            <SummaryDetail
              label="Delivery Date"
              value={
                orderInfo.deliveryDate ||
                "Not selected"
              }
            />

            <SummaryDetail
              label="Payment"
              value={
                orderInfo.paymentTerms
              }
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

        {required && (
          <strong>
            *
          </strong>
        )}
      </span>

      {children}
    </label>
  );
}

function OrderItem({
  item,
  index,
  products,
  canRemove,
  updateItem,
  handleProductSelection,
  removeItem,
  formatCurrency,
}) {
  const amount =
    (Number(item.quantity) ||
      0) *
    (Number(item.rate) || 0);

  return (
    <div className="create-order-item">
      <div className="create-order-item-number">
        {index + 1}
      </div>

      <div className="create-order-item-fields">
        <div className="create-order-item-field product">
          <label>
            Product *
          </label>

          <select
            value={
              item.productId
            }
            onChange={(event) =>
              handleProductSelection(
                item.id,
                event.target.value
              )
            }
          >
            <option value="">
              Select product
            </option>

            {products.map(
              (product) => (
                <option
                  key={
                    product.id
                  }
                  value={
                    product.id
                  }
                >
                  {product.name}
                </option>
              )
            )}
          </select>
        </div>

        <div className="create-order-item-field hsn">
          <label>
            HSN Code
          </label>

          <input
            type="text"
            value={item.hsn}
            onChange={(event) =>
              updateItem(
                item.id,
                "hsn",
                event.target.value
              )
            }
            placeholder="HSN"
          />
        </div>

        <div className="create-order-item-field specification">
          <label>
            Size / Specification
          </label>

          <input
            type="text"
            value={
              item.specification
            }
            onChange={(event) =>
              updateItem(
                item.id,
                "specification",
                event.target.value
              )
            }
            placeholder="Example: 50mm"
          />
        </div>

        <div className="create-order-item-field quantity">
          <label>
            Quantity *
          </label>

          <input
            type="number"
            min="0"
            value={
              item.quantity
            }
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

        <div className="create-order-item-field unit">
          <label>
            Unit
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
            <option>
              KG
            </option>

            <option>
              MT
            </option>

            <option>
              PCS
            </option>

            <option>
              Sheet
            </option>

            <option>
              Meter
            </option>
          </select>
        </div>

        <div className="create-order-item-field rate">
          <label>
            Rate *
          </label>

          <input
            type="number"
            min="0"
            value={
              item.rate
            }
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

        <div className="create-order-item-field amount">
          <label>
            Amount
          </label>

          <strong>
            {formatCurrency(
              amount
            )}
          </strong>
        </div>
      </div>

      <button
        type="button"
        className="create-order-remove-item"
        disabled={!canRemove}
        onClick={() =>
          removeItem(item.id)
        }
        aria-label={`Remove item ${
          index + 1
        }`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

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