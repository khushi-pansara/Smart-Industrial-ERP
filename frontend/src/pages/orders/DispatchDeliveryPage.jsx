import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  PackageCheck,
  Plus,
  RefreshCcw,
  Search,
  Truck,
  X,
} from "lucide-react";

import "../../styles/dispatchDelivery.css";

function DispatchDeliveryPage() {
  const [dispatchPanelOpen, setDispatchPanelOpen] =
    useState(false);

  const [dispatchForm, setDispatchForm] = useState({
    orderNo: "",
    customer: "",
    product: "",
    quantity: "",
    transporter: "",
    vehicleNo: "",
    trackingNo: "",
    dispatchDate: "",
    expectedDelivery: "",
    remarks: "",
  });

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleOpenDispatch = () => {
    setDispatchPanelOpen(true);
  };

  const handleCloseDispatch = () => {
    setDispatchPanelOpen(false);
  };

  const handleDispatchChange = (field, value) => {
    setDispatchForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const selectedOrder = useMemo(() => {
    const availableOrders = {
      "ORD-2026-186": {
        customer: "Sharma Industries",
        product: "PP Rod 50mm",
        quantity: "5.2 MT",
      },

      "ORD-2026-183": {
        customer: "ABC Plastics",
        product: "PP Sheet 8mm",
        quantity: "4.1 MT",
      },

      "ORD-2026-177": {
        customer: "Prime Polymer",
        product: "HDPE Rod 75mm",
        quantity: "6.4 MT",
      },

      "ORD-2026-170": {
        customer: "Kohinoor Corp.",
        product: "Nylon Rod 40mm",
        quantity: "2.5 MT",
      },
    };

    return availableOrders[dispatchForm.orderNo] || null;
  }, [dispatchForm.orderNo]);

  const handleOrderSelection = (orderNo) => {
    const orderMap = {
      "ORD-2026-186": {
        customer: "Sharma Industries",
        product: "PP Rod 50mm",
        quantity: "5.2 MT",
      },

      "ORD-2026-183": {
        customer: "ABC Plastics",
        product: "PP Sheet 8mm",
        quantity: "4.1 MT",
      },

      "ORD-2026-177": {
        customer: "Prime Polymer",
        product: "HDPE Rod 75mm",
        quantity: "6.4 MT",
      },

      "ORD-2026-170": {
        customer: "Kohinoor Corp.",
        product: "Nylon Rod 40mm",
        quantity: "2.5 MT",
      },
    };

    const order = orderMap[orderNo];

    setDispatchForm((current) => ({
      ...current,
      orderNo,
      customer: order?.customer || "",
      product: order?.product || "",
      quantity: order?.quantity || "",
    }));
  };

  const handleSaveDispatch = () => {
    if (!dispatchForm.orderNo) {
      alert("Please select an order.");
      return;
    }

    if (!dispatchForm.transporter.trim()) {
      alert("Please enter transporter name.");
      return;
    }

    if (!dispatchForm.dispatchDate) {
      alert("Please select dispatch date.");
      return;
    }

    const existingDispatches = JSON.parse(
      localStorage.getItem("industryConnectDispatches") || "[]"
    );

    const newDispatch = {
      id: `DSP-${Date.now()}`,
      ...dispatchForm,
      createdAt: new Date().toISOString(),
      status: "Dispatched",
      podStatus: "Pending",
    };

    localStorage.setItem(
      "industryConnectDispatches",
      JSON.stringify([
        newDispatch,
        ...existingDispatches,
      ])
    );

    setDispatchForm({
      orderNo: "",
      customer: "",
      product: "",
      quantity: "",
      transporter: "",
      vehicleNo: "",
      trackingNo: "",
      dispatchDate: "",
      expectedDelivery: "",
      remarks: "",
    });

    setDispatchPanelOpen(false);

    alert("Dispatch created successfully.");
  };

  return (
    <div className="dispatch-page">
      <section className="dispatch-header">
        <div>
          <p className="dispatch-eyebrow">
            Orders
          </p>

          <h1>Dispatch & Delivery</h1>

          <p>
            Manage dispatch readiness, transportation,
            tracking, delivery status, and POD records.
          </p>
        </div>

        <div className="dispatch-header-actions">
          <button
            type="button"
            className="dispatch-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="dispatch-primary-button"
            onClick={handleOpenDispatch}
          >
            <Plus size={16} />
            Create Dispatch
          </button>
        </div>
      </section>

      <section className="dispatch-summary-grid">
        <DispatchSummaryCard
          title="Ready for Dispatch"
          value="18"
          icon={<PackageCheck size={20} />}
        />

        <DispatchSummaryCard
          title="Dispatch Today"
          value="7"
          status="today"
          icon={<Truck size={20} />}
        />

        <DispatchSummaryCard
          title="In Transit"
          value="12"
          status="transit"
          icon={<Clock3 size={20} />}
        />

        <DispatchSummaryCard
          title="Delivered"
          value="46"
          status="delivered"
          icon={<CheckCircle2 size={20} />}
        />

        <DispatchSummaryCard
          title="Delayed"
          value="3"
          status="delayed"
          icon={<AlertTriangle size={20} />}
        />
      </section>

      <section className="dispatch-main-grid">
        <div className="dispatch-panel dispatch-status-panel">
          <div className="dispatch-panel-header">
            <div>
              <h2>Delivery Status</h2>
              <p>Current shipment distribution.</p>
            </div>

            <button type="button">
              This Month
            </button>
          </div>

          <div className="dispatch-status-content">
            <div className="dispatch-status-donut">
              <div className="dispatch-status-center">
                <strong>86</strong>
                <span>Shipments</span>
              </div>
            </div>

            <div className="dispatch-status-list">
              <DispatchStatusRow
                label="Ready"
                value="18"
                status="ready"
              />

              <DispatchStatusRow
                label="Dispatched"
                value="7"
                status="dispatched"
              />

              <DispatchStatusRow
                label="In Transit"
                value="12"
                status="transit"
              />

              <DispatchStatusRow
                label="Delivered"
                value="46"
                status="delivered"
              />

              <DispatchStatusRow
                label="Delayed"
                value="3"
                status="delayed"
              />
            </div>
          </div>
        </div>

        <div className="dispatch-panel dispatch-today-panel">
          <div className="dispatch-panel-header">
            <div>
              <h2>Today's Dispatches</h2>
              <p>Shipments planned for today.</p>
            </div>
          </div>

          <TodayDispatch
            orderNo="ORD-2026-186"
            customer="Sharma Industries"
            transporter="Shree Roadways"
            status="Ready"
          />

          <TodayDispatch
            orderNo="ORD-2026-183"
            customer="ABC Plastics"
            transporter="Patel Logistics"
            status="Loading"
          />

          <TodayDispatch
            orderNo="ORD-2026-177"
            customer="Prime Polymer"
            transporter="VRL Logistics"
            status="Ready"
          />
        </div>

        <div className="dispatch-panel pod-panel">
          <div className="dispatch-panel-header">
            <div>
              <h2>POD Status</h2>
              <p>Proof of delivery records.</p>
            </div>
          </div>

          <PodRow
            label="POD Received"
            value="42"
            status="received"
          />

          <PodRow
            label="POD Pending"
            value="8"
            status="pending"
          />

          <PodRow
            label="Delivery Issues"
            value="2"
            status="issue"
          />
        </div>
      </section>

      <section className="dispatch-panel dispatch-table-panel">
        <div className="dispatch-panel-header dispatch-table-header">
          <div>
            <h2>Dispatch & Delivery Records</h2>
            <p>
              Track all active and completed shipments.
            </p>
          </div>

          <div className="dispatch-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search order, customer, vehicle or transporter..."
            />
          </div>
        </div>

        <div className="dispatch-table-wrapper">
          <table className="dispatch-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Transporter</th>
                <th>Vehicle</th>
                <th>LR / Tracking No.</th>
                <th>Dispatch Date</th>
                <th>Expected Delivery</th>
                <th>Priority</th>
                <th>Status</th>
                <th>POD</th>
              </tr>
            </thead>

            <tbody>
              <DispatchRow
                orderNo="ORD-2026-186"
                customer="Sharma Industries"
                product="PP Rod 50mm"
                quantity="5.2 MT"
                transporter="Shree Roadways"
                vehicle="GJ06AB4321"
                tracking="LR-58421"
                dispatchDate="08 Aug 2026"
                deliveryDate="09 Aug 2026"
                priority="Critical"
                priorityClass="critical"
                status="Ready"
                statusClass="ready"
                pod="Pending"
                podClass="pending"
              />

              <DispatchRow
                orderNo="ORD-2026-183"
                customer="ABC Plastics"
                product="PP Sheet 8mm"
                quantity="4.1 MT"
                transporter="Patel Logistics"
                vehicle="GJ06CD7290"
                tracking="LR-58412"
                dispatchDate="08 Aug 2026"
                deliveryDate="10 Aug 2026"
                priority="Urgent"
                priorityClass="urgent"
                status="Loading"
                statusClass="loading"
                pod="Pending"
                podClass="pending"
              />

              <DispatchRow
                orderNo="ORD-2026-175"
                customer="Narmada Traders"
                product="HDPE Sheet 10mm"
                quantity="3.8 MT"
                transporter="VRL Logistics"
                vehicle="GJ01XY1221"
                tracking="LR-58398"
                dispatchDate="07 Aug 2026"
                deliveryDate="09 Aug 2026"
                priority="Normal"
                priorityClass="normal"
                status="In Transit"
                statusClass="transit"
                pod="Pending"
                podClass="pending"
              />

              <DispatchRow
                orderNo="ORD-2026-170"
                customer="Kohinoor Corp."
                product="Nylon Rod 40mm"
                quantity="2.5 MT"
                transporter="Safe Express"
                vehicle="MH04JK5512"
                tracking="LR-58351"
                dispatchDate="06 Aug 2026"
                deliveryDate="08 Aug 2026"
                priority="High"
                priorityClass="high"
                status="Delivered"
                statusClass="delivered"
                pod="Received"
                podClass="received"
              />

              <DispatchRow
                orderNo="ORD-2026-166"
                customer="Galaxy Engineering"
                product="HDPE Rod 75mm"
                quantity="6.4 MT"
                transporter="Patel Logistics"
                vehicle="GJ05ZZ9012"
                tracking="LR-58291"
                dispatchDate="05 Aug 2026"
                deliveryDate="07 Aug 2026"
                priority="High"
                priorityClass="high"
                status="Delayed"
                statusClass="delayed"
                pod="Issue"
                podClass="issue"
              />
            </tbody>
          </table>
        </div>
      </section>

      <section className="dispatch-bottom-grid">
        <div className="dispatch-panel">
          <div className="dispatch-panel-header">
            <div>
              <h2>Delivery Alerts</h2>
              <p>
                Issues requiring logistics attention.
              </p>
            </div>
          </div>

          <DeliveryAlert
            icon={<AlertTriangle size={17} />}
            title="ORD-2026-166 Delivery Delayed"
            detail="Shipment has crossed the expected delivery date."
            status="danger"
          />

          <DeliveryAlert
            icon={<Clock3 size={17} />}
            title="2 POD Documents Pending"
            detail="Follow-up required with transporter."
            status="warning"
          />

          <DeliveryAlert
            icon={<Truck size={17} />}
            title="Vehicle Assignment Pending"
            detail="One dispatch scheduled today still requires a vehicle."
            status="warning"
          />
        </div>

        <div className="dispatch-panel">
          <div className="dispatch-panel-header">
            <div>
              <h2>Transporter Activity</h2>
              <p>
                Current shipment load by transporter.
              </p>
            </div>
          </div>

          <TransporterRow
            name="Shree Roadways"
            shipments="8 Shipments"
            status="Active"
          />

          <TransporterRow
            name="Patel Logistics"
            shipments="6 Shipments"
            status="Active"
          />

          <TransporterRow
            name="VRL Logistics"
            shipments="5 Shipments"
            status="Active"
          />

          <TransporterRow
            name="Safe Express"
            shipments="3 Shipments"
            status="Active"
          />
        </div>
      </section>

      {dispatchPanelOpen && (
        <>
          <div
            className="dispatch-drawer-backdrop"
            onClick={handleCloseDispatch}
          ></div>

          <aside className="dispatch-create-drawer">
            <div className="dispatch-drawer-header">
              <div>
                <p>Create Dispatch</p>
                <h2>Dispatch Details</h2>
              </div>

              <button
                type="button"
                onClick={handleCloseDispatch}
                aria-label="Close create dispatch"
              >
                <X size={20} />
              </button>
            </div>

            <div className="dispatch-drawer-body">
              <label className="dispatch-form-field">
                <span>Order Number *</span>

                <select
                  value={dispatchForm.orderNo}
                  onChange={(event) =>
                    handleOrderSelection(
                      event.target.value
                    )
                  }
                >
                  <option value="">
                    Select ready order
                  </option>

                  <option value="ORD-2026-186">
                    ORD-2026-186
                  </option>

                  <option value="ORD-2026-183">
                    ORD-2026-183
                  </option>

                  <option value="ORD-2026-177">
                    ORD-2026-177
                  </option>

                  <option value="ORD-2026-170">
                    ORD-2026-170
                  </option>
                </select>
              </label>

              <div className="dispatch-form-grid">
                <label className="dispatch-form-field">
                  <span>Customer</span>

                  <input
                    type="text"
                    value={dispatchForm.customer}
                    readOnly
                    placeholder="Auto-filled"
                  />
                </label>

                <label className="dispatch-form-field">
                  <span>Quantity</span>

                  <input
                    type="text"
                    value={dispatchForm.quantity}
                    onChange={(event) =>
                      handleDispatchChange(
                        "quantity",
                        event.target.value
                      )
                    }
                    placeholder="Dispatch quantity"
                  />
                </label>
              </div>

              <label className="dispatch-form-field">
                <span>Product</span>

                <input
                  type="text"
                  value={dispatchForm.product}
                  readOnly
                  placeholder="Auto-filled"
                />
              </label>

              <label className="dispatch-form-field">
                <span>Transporter *</span>

                <input
                  type="text"
                  value={dispatchForm.transporter}
                  onChange={(event) =>
                    handleDispatchChange(
                      "transporter",
                      event.target.value
                    )
                  }
                  placeholder="Enter transporter name"
                />
              </label>

              <div className="dispatch-form-grid">
                <label className="dispatch-form-field">
                  <span>Vehicle Number</span>

                  <input
                    type="text"
                    value={dispatchForm.vehicleNo}
                    onChange={(event) =>
                      handleDispatchChange(
                        "vehicleNo",
                        event.target.value
                      )
                    }
                    placeholder="GJ06AB1234"
                  />
                </label>

                <label className="dispatch-form-field">
                  <span>LR / Tracking No.</span>

                  <input
                    type="text"
                    value={dispatchForm.trackingNo}
                    onChange={(event) =>
                      handleDispatchChange(
                        "trackingNo",
                        event.target.value
                      )
                    }
                    placeholder="Enter LR / tracking"
                  />
                </label>
              </div>

              <div className="dispatch-form-grid">
                <label className="dispatch-form-field">
                  <span>Dispatch Date *</span>

                  <input
                    type="date"
                    value={dispatchForm.dispatchDate}
                    onChange={(event) =>
                      handleDispatchChange(
                        "dispatchDate",
                        event.target.value
                      )
                    }
                  />
                </label>

                <label className="dispatch-form-field">
                  <span>Expected Delivery</span>

                  <input
                    type="date"
                    value={
                      dispatchForm.expectedDelivery
                    }
                    onChange={(event) =>
                      handleDispatchChange(
                        "expectedDelivery",
                        event.target.value
                      )
                    }
                  />
                </label>
              </div>

              <label className="dispatch-form-field">
                <span>Remarks</span>

                <textarea
                  value={dispatchForm.remarks}
                  onChange={(event) =>
                    handleDispatchChange(
                      "remarks",
                      event.target.value
                    )
                  }
                  placeholder="Packing, delivery or transporter instructions..."
                />
              </label>

              {selectedOrder && (
                <div className="dispatch-selected-order">
                  <span>Selected Order</span>

                  <strong>
                    {selectedOrder.customer}
                  </strong>

                  <p>
                    {selectedOrder.product} ·{" "}
                    {selectedOrder.quantity}
                  </p>
                </div>
              )}
            </div>

            <div className="dispatch-drawer-footer">
              <button
                type="button"
                className="dispatch-drawer-cancel"
                onClick={handleCloseDispatch}
              >
                Cancel
              </button>

              <button
                type="button"
                className="dispatch-drawer-save"
                onClick={handleSaveDispatch}
              >
                Create Dispatch
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}

function DispatchSummaryCard({
  title,
  value,
  icon,
  status = "default",
}) {
  return (
    <div className={`dispatch-summary-card ${status}`}>
      <div className="dispatch-summary-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

function DispatchStatusRow({
  label,
  value,
  status,
}) {
  return (
    <div className="dispatch-status-row">
      <div>
        <span
          className={`dispatch-status-dot ${status}`}
        ></span>

        {label}
      </div>

      <strong>{value}</strong>
    </div>
  );
}

function TodayDispatch({
  orderNo,
  customer,
  transporter,
  status,
}) {
  return (
    <div className="today-dispatch-row">
      <div>
        <strong>{orderNo}</strong>
        <h4>{customer}</h4>
        <p>{transporter}</p>
      </div>

      <span
        className={`today-dispatch-status ${status
          .toLowerCase()
          .replaceAll(" ", "-")}`}
      >
        {status}
      </span>
    </div>
  );
}

function PodRow({
  label,
  value,
  status,
}) {
  return (
    <div className="pod-row">
      <span>{label}</span>

      <strong className={status}>
        {value}
      </strong>
    </div>
  );
}

function DispatchRow({
  orderNo,
  customer,
  product,
  quantity,
  transporter,
  vehicle,
  tracking,
  dispatchDate,
  deliveryDate,
  priority,
  priorityClass,
  status,
  statusClass,
  pod,
  podClass,
}) {
  return (
    <tr>
      <td>
        <strong>{orderNo}</strong>
      </td>

      <td>{customer}</td>
      <td>{product}</td>
      <td>{quantity}</td>
      <td>{transporter}</td>
      <td>{vehicle}</td>
      <td>{tracking}</td>
      <td>{dispatchDate}</td>
      <td>{deliveryDate}</td>

      <td>
        <span
          className={`dispatch-priority ${priorityClass}`}
        >
          {priority}
        </span>
      </td>

      <td>
        <span
          className={`delivery-status ${statusClass}`}
        >
          {status}
        </span>
      </td>

      <td>
        <span
          className={`pod-status ${podClass}`}
        >
          {pod}
        </span>
      </td>
    </tr>
  );
}

function DeliveryAlert({
  icon,
  title,
  detail,
  status,
}) {
  return (
    <div className="delivery-alert-row">
      <div className={`delivery-alert-icon ${status}`}>
        {icon}
      </div>

      <div>
        <h4>{title}</h4>
        <p>{detail}</p>
      </div>
    </div>
  );
}

function TransporterRow({
  name,
  shipments,
  status,
}) {
  return (
    <div className="transporter-row">
      <div className="transporter-icon">
        <Truck size={17} />
      </div>

      <div>
        <h4>{name}</h4>
        <p>{shipments}</p>
      </div>

      <span className="transporter-status">
        {status}
      </span>
    </div>
  );
}

export default DispatchDeliveryPage;