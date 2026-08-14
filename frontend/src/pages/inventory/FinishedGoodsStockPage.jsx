import { useMemo, useState } from "react";

import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  Eye,
  PackageCheck,
  RefreshCcw,
  Search,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/finishedGoodsStock.css";

const initialFinishedGoods = [
  {
    id: "FG-001",
    code: "PP-ROD-50",
    product: "PP Rod",
    material: "Polypropylene",
    specification: "50 mm",
    batch: "FG-PP-140826-01",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    stock: 505,
    reserved: 420,
    unit: "KG",
    location: "FG-A01",
    productionDate: "14 Aug 2026",
    qcStatus: "Approved",
    dispatchStatus: "Partially Reserved",
    stockAge: 0,
    rate: 175,
  },
  {
    id: "FG-002",
    code: "HDPE-ROD-75",
    product: "HDPE Rod",
    material: "HDPE",
    specification: "75 mm",
    batch: "FG-HD-130826-04",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    stock: 640,
    reserved: 640,
    unit: "KG",
    location: "FG-A03",
    productionDate: "13 Aug 2026",
    qcStatus: "Approved",
    dispatchStatus: "Reserved",
    stockAge: 1,
    rate: 168,
  },
  {
    id: "FG-003",
    code: "PP-SHEET-8",
    product: "PP Sheet",
    material: "Polypropylene",
    specification: "8 mm",
    batch: "FG-PS-140826-03",
    orderNo: "ORD-2026-183",
    customer: "ABC Plastics",
    stock: 380,
    reserved: 300,
    unit: "KG",
    location: "FG-B02",
    productionDate: "14 Aug 2026",
    qcStatus: "Approved",
    dispatchStatus: "Partially Reserved",
    stockAge: 0,
    rate: 192,
  },
  {
    id: "FG-004",
    code: "NYLON-ROD-40",
    product: "Nylon Rod",
    material: "Nylon",
    specification: "40 mm",
    batch: "FG-NY-120826-05",
    orderNo: "",
    customer: "",
    stock: 215,
    reserved: 0,
    unit: "KG",
    location: "FG-C01",
    productionDate: "12 Aug 2026",
    qcStatus: "Approved",
    dispatchStatus: "Available",
    stockAge: 2,
    rate: 265,
  },
  {
    id: "FG-005",
    code: "HDPE-SHEET-10",
    product: "HDPE Sheet",
    material: "HDPE",
    specification: "10 mm",
    batch: "FG-HS-110826-02",
    orderNo: "",
    customer: "",
    stock: 145,
    reserved: 0,
    unit: "KG",
    location: "FG-B04",
    productionDate: "11 Aug 2026",
    qcStatus: "Approved",
    dispatchStatus: "Available",
    stockAge: 3,
    rate: 188,
  },
];

const recentMovements = [
  {
    id: "FGM-1001",
    date: "14 Aug 2026 · 02:10 PM",
    product: "PP Rod 50 mm",
    reference: "PROD-2026-186",
    type: "Production Receipt",
    quantity: "+505 KG",
  },
  {
    id: "FGM-1002",
    date: "14 Aug 2026 · 01:45 PM",
    product: "PP Sheet 8 mm",
    reference: "ORD-2026-183",
    type: "Order Reservation",
    quantity: "-300 KG",
  },
  {
    id: "FGM-1003",
    date: "13 Aug 2026 · 06:20 PM",
    product: "HDPE Rod 75 mm",
    reference: "ORD-2026-177",
    type: "Order Reservation",
    quantity: "-640 KG",
  },
  {
    id: "FGM-1004",
    date: "13 Aug 2026 · 05:50 PM",
    product: "HDPE Rod 75 mm",
    reference: "PROD-2026-177",
    type: "Production Receipt",
    quantity: "+640 KG",
  },
];

function FinishedGoodsStockPage() {
  const [items] =
    useState(initialFinishedGoods);

  const [search, setSearch] =
    useState("");

  const [materialFilter, setMaterialFilter] =
    useState("All");

  const [dispatchFilter, setDispatchFilter] =
    useState("All");

  const [selectedItem, setSelectedItem] =
    useState(null);

  const summary = useMemo(() => {
    const totalStock = items.reduce(
      (total, item) =>
        total + item.stock,
      0
    );

    const reserved = items.reduce(
      (total, item) =>
        total + item.reserved,
      0
    );

    const stockValue = items.reduce(
      (total, item) =>
        total +
        item.stock * item.rate,
      0
    );

    const available =
      totalStock - reserved;

    const ready = items.filter(
      (item) =>
        item.dispatchStatus ===
          "Available" ||
        item.dispatchStatus ===
          "Partially Reserved"
    ).length;

    return {
      totalStock,
      reserved,
      available,
      ready,
      stockValue,
    };
  }, [items]);

  const materials = useMemo(
    () => [
      "All",
      ...new Set(
        items.map(
          (item) => item.material
        )
      ),
    ],
    [items]
  );

  const filteredItems = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return items.filter(
      (item) => {
        const matchesSearch =
          !query ||
          [
            item.code,
            item.product,
            item.material,
            item.specification,
            item.batch,
            item.orderNo,
            item.customer,
            item.location,
          ].some((value) =>
            String(value)
              .toLowerCase()
              .includes(query)
          );

        const matchesMaterial =
          materialFilter === "All" ||
          item.material ===
            materialFilter;

        const matchesDispatch =
          dispatchFilter === "All" ||
          item.dispatchStatus ===
            dispatchFilter;

        return (
          matchesSearch &&
          matchesMaterial &&
          matchesDispatch
        );
      }
    );
  }, [
    items,
    search,
    materialFilter,
    dispatchFilter,
  ]);

  return (
    <div className="finished-goods-page">
      <section className="finished-goods-header">
        <div>
          <p className="finished-goods-eyebrow">
            Inventory
          </p>

          <h1>
            Finished Goods Stock
          </h1>

          <p>
            Monitor completed products,
            reserved quantities, available
            stock, dispatch readiness and
            finished inventory value.
          </p>
        </div>

        <button
          type="button"
          className="finished-goods-refresh-button"
          onClick={() =>
            window.location.reload()
          }
        >
          <RefreshCcw size={16} />
          Refresh
        </button>
      </section>

      <section className="finished-goods-summary-grid">
        <SummaryCard
          icon={<Boxes size={20} />}
          label="Finished Stock"
          value={`${summary.totalStock.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Total physical quantity"
          type="stock"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Available Stock"
          value={`${summary.available.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Available for allocation"
          type="available"
        />

        <SummaryCard
          icon={<PackageCheck size={20} />}
          label="Reserved Stock"
          value={`${summary.reserved.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Reserved against orders"
          type="reserved"
        />

        <SummaryCard
          icon={<Truck size={20} />}
          label="Dispatch Ready"
          value={summary.ready}
          detail="Stock lines available"
          type="dispatch"
        />

        <SummaryCard
          icon={<CheckCircle2 size={20} />}
          label="Stock Value"
          value={`₹${summary.stockValue.toLocaleString(
            "en-IN"
          )}`}
          detail="Estimated finished value"
          type="value"
        />
      </section>

      <section className="finished-goods-card">
        <div className="finished-goods-card-header">
          <div>
            <h2>
              Finished Goods Inventory
            </h2>

            <p>
              Current finished production
              available in stores.
            </p>
          </div>
        </div>

        <div className="finished-goods-toolbar">
          <div className="finished-goods-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search product, material, order, batch or location..."
            />
          </div>

          <select
            value={materialFilter}
            onChange={(event) =>
              setMaterialFilter(
                event.target.value
              )
            }
          >
            {materials.map(
              (material) => (
                <option
                  key={material}
                  value={material}
                >
                  {material === "All"
                    ? "All Materials"
                    : material}
                </option>
              )
            )}
          </select>

          <select
            value={dispatchFilter}
            onChange={(event) =>
              setDispatchFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Availability
            </option>

            <option value="Available">
              Available
            </option>

            <option value="Partially Reserved">
              Partially Reserved
            </option>

            <option value="Reserved">
              Reserved
            </option>
          </select>
        </div>

        <div className="finished-goods-table-wrapper">
          <table className="finished-goods-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Material</th>
                <th>Specification</th>
                <th>Current Stock</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Location</th>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Batch / Lot</th>
                <th>Production Date</th>
                <th>QC Status</th>
                <th>Dispatch Status</th>
                <th>Stock Age</th>
                <th>Rate</th>
                <th>Stock Value</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map(
                (item) => (
                  <FinishedGoodsRow
                    key={item.id}
                    item={item}
                    onView={() =>
                      setSelectedItem(
                        item
                      )
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="finished-goods-bottom-grid">
        <div className="finished-goods-card">
          <div className="finished-goods-card-header">
            <div>
              <h2>
                Stock Attention
              </h2>

              <p>
                Finished inventory requiring
                review.
              </p>
            </div>

            <AlertTriangle size={18} />
          </div>

          <div className="finished-goods-alert-list">
            {items
              .filter(
                (item) =>
                  item.stock -
                    item.reserved <
                  100
              )
              .map((item) => (
                <div
                  key={item.id}
                  className="finished-goods-alert-row"
                >
                  <div>
                    <strong>
                      {item.product}{" "}
                      {
                        item.specification
                      }
                    </strong>

                    <span>
                      {item.code}
                    </span>
                  </div>

                  <div>
                    <strong>
                      {Math.max(
                        item.stock -
                          item.reserved,
                        0
                      )}{" "}
                      {item.unit}
                    </strong>

                    <span>
                      Available
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="finished-goods-card">
          <div className="finished-goods-card-header">
            <div>
              <h2>
                Recent Finished Goods Movement
              </h2>

              <p>
                Latest production receipts and
                reservations.
              </p>
            </div>

            <Clock3 size={18} />
          </div>

          <div className="finished-goods-movement-list">
            {recentMovements.map(
              (movement) => (
                <div
                  key={movement.id}
                  className="finished-goods-movement-row"
                >
                  <div>
                    <strong>
                      {movement.product}
                    </strong>

                    <span>
                      {
                        movement.reference
                      }
                    </span>
                  </div>

                  <div>
                    <span>
                      {movement.type}
                    </span>

                    <strong
                      className={
                        movement.quantity.startsWith(
                          "+"
                        )
                          ? "positive"
                          : "negative"
                      }
                    >
                      {
                        movement.quantity
                      }
                    </strong>
                  </div>

                  <small>
                    {movement.date}
                  </small>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="finished-goods-modal-backdrop"
          onClick={() =>
            setSelectedItem(null)
          }
        >
          <div
            className="finished-goods-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="finished-goods-modal-header">
              <div>
                <p>
                  FINISHED GOODS
                </p>

                <h2>
                  {selectedItem.product}{" "}
                  {
                    selectedItem.specification
                  }
                </h2>

                <span>
                  {selectedItem.code}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedItem(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="finished-goods-modal-body">
              <div className="finished-goods-detail-grid">
                <Detail
                  label="Material"
                  value={
                    selectedItem.material
                  }
                />

                <Detail
                  label="Specification"
                  value={
                    selectedItem.specification
                  }
                />

                <Detail
                  label="Current Stock"
                  value={`${selectedItem.stock} ${selectedItem.unit}`}
                />

                <Detail
                  label="Reserved Stock"
                  value={`${selectedItem.reserved} ${selectedItem.unit}`}
                />

                <Detail
                  label="Available Stock"
                  value={`${Math.max(
                    selectedItem.stock -
                      selectedItem.reserved,
                    0
                  )} ${
                    selectedItem.unit
                  }`}
                />

                <Detail
                  label="Storage Location"
                  value={
                    selectedItem.location
                  }
                />

                <Detail
                  label="Order Number"
                  value={
                    selectedItem.orderNo ||
                    "Not Reserved"
                  }
                />

                <Detail
                  label="Customer"
                  value={
                    selectedItem.customer ||
                    "Not Reserved"
                  }
                />

                <Detail
                  label="Batch / Lot"
                  value={
                    selectedItem.batch
                  }
                />

                <Detail
                  label="Production Date"
                  value={
                    selectedItem.productionDate
                  }
                />

                <Detail
                  label="Quality Status"
                  value={
                    selectedItem.qcStatus
                  }
                />

                <Detail
                  label="Dispatch Status"
                  value={
                    selectedItem.dispatchStatus
                  }
                />

                <Detail
                  label="Stock Age"
                  value={`${selectedItem.stockAge} Day${
                    selectedItem.stockAge ===
                    1
                      ? ""
                      : "s"
                  }`}
                />

                <Detail
                  label="Rate"
                  value={`₹${selectedItem.rate}/${selectedItem.unit}`}
                />

                <Detail
                  label="Stock Value"
                  value={`₹${(
                    selectedItem.stock *
                    selectedItem.rate
                  ).toLocaleString(
                    "en-IN"
                  )}`}
                />
              </div>
            </div>

            <div className="finished-goods-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedItem(null)
                }
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`finished-goods-summary-card ${type}`}
    >
      <div className="finished-goods-summary-icon">
        {icon}
      </div>

      <div>
        <p>{label}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function FinishedGoodsRow({
  item,
  onView,
}) {
  const available =
    Math.max(
      item.stock - item.reserved,
      0
    );

  return (
    <tr>
      <td>
        <div className="finished-goods-product">
          <strong>
            {item.product}
          </strong>

          <span>{item.code}</span>
        </div>
      </td>

      <td>{item.material}</td>
      <td>{item.specification}</td>

      <td>
        <strong>
          {item.stock} {item.unit}
        </strong>
      </td>

      <td>
        {item.reserved} {item.unit}
      </td>

      <td>
        {available} {item.unit}
      </td>

      <td>{item.location}</td>

      <td>
        {item.orderNo || "-"}
      </td>

      <td>
        {item.customer || "-"}
      </td>

      <td>{item.batch}</td>

      <td>
        {item.productionDate}
      </td>

      <td>
        <span className="finished-goods-qc">
          {item.qcStatus}
        </span>
      </td>

      <td>
        <span
          className={`finished-goods-dispatch-status ${item.dispatchStatus
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {item.dispatchStatus}
        </span>
      </td>

      <td>
        {item.stockAge} Day
        {item.stockAge === 1
          ? ""
          : "s"}
      </td>

      <td>
        ₹{item.rate}
      </td>

      <td>
        ₹{(
          item.stock * item.rate
        ).toLocaleString("en-IN")}
      </td>

      <td>
        <button
          type="button"
          className="finished-goods-view-button"
          onClick={onView}
        >
          <Eye size={14} />
          View
        </button>
      </td>
    </tr>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="finished-goods-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default FinishedGoodsStockPage;