import { useMemo, useState } from "react";

import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpFromLine,
  Boxes,
  Clock3,
  Eye,
  History,
  Search,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/inventoryHistory.css";

const initialTransactions = [
  {
    id: "INV-TXN-2026-0819-001",
    date: "19 Aug 2026",
    time: "02:18 PM",
    transactionType: "Stock Entry",
    stockType: "Raw Material",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    quantityIn: 850,
    quantityOut: 0,
    balanceAfter: 4280,
    unit: "KG",
    sourceDestination: "Reliance Industries",
    reference: "GRN-2026-0819-04",
    handledBy: "Stores Team",
    location: "RM-A01",
    remarks: "Incoming raw material receipt",
    status: "Posted",
  },
  {
    id: "INV-TXN-2026-0819-002",
    date: "19 Aug 2026",
    time: "01:45 PM",
    transactionType: "Stock Issue",
    stockType: "Raw Material",
    item: "HDPE Extrusion Grade",
    batch: "HD-B180826",
    quantityIn: 0,
    quantityOut: 410,
    balanceAfter: 2860,
    unit: "KG",
    sourceDestination: "Production / EX-07",
    reference: "PROD-2026-205",
    handledBy: "Mahesh Solanki",
    location: "RM-A02",
    remarks: "Issued for scheduled production",
    status: "Posted",
  },
  {
    id: "INV-TXN-2026-0819-003",
    date: "19 Aug 2026",
    time: "12:30 PM",
    transactionType: "Stock Transfer",
    stockType: "Finished Goods",
    item: "PP Rod 50 mm",
    batch: "FG-PP-190826-01",
    quantityIn: 0,
    quantityOut: 320,
    balanceAfter: 505,
    unit: "KG",
    sourceDestination: "FG-A01 → Dispatch Holding",
    reference: "ORD-2026-214",
    handledBy: "Dispatch Team",
    location: "Dispatch Holding",
    remarks: "Moved for dispatch preparation",
    status: "Completed",
  },
  {
    id: "INV-TXN-2026-0819-004",
    date: "19 Aug 2026",
    time: "11:42 AM",
    transactionType: "Production Receipt",
    stockType: "Finished Goods",
    item: "PP Rod 50 mm",
    batch: "FG-PP-190826-01",
    quantityIn: 520,
    quantityOut: 0,
    balanceAfter: 825,
    unit: "KG",
    sourceDestination: "Production",
    reference: "PROD-2026-203",
    handledBy: "Production Team",
    location: "FG-A01",
    remarks: "Finished production received into stock",
    status: "Posted",
  },
  {
    id: "INV-TXN-2026-0818-005",
    date: "18 Aug 2026",
    time: "05:20 PM",
    transactionType: "Manual Adjustment",
    stockType: "Raw Material",
    item: "Black Masterbatch",
    batch: "MB-B180826",
    quantityIn: 0,
    quantityOut: 8,
    balanceAfter: 185,
    unit: "KG",
    sourceDestination: "Inventory Adjustment",
    reference: "ADJ-2026-018",
    handledBy: "Inventory Manager",
    location: "RM-C01",
    remarks: "Physical stock reconciliation",
    status: "Approved",
  },
  {
    id: "INV-TXN-2026-0818-006",
    date: "18 Aug 2026",
    time: "03:15 PM",
    transactionType: "Stock Entry",
    stockType: "Raw Material",
    item: "Black Masterbatch",
    batch: "MB-B180826",
    quantityIn: 70,
    quantityOut: 0,
    balanceAfter: 215,
    unit: "KG",
    sourceDestination: "ColourTech Polymers",
    reference: "GRN-2026-0818-08",
    handledBy: "Stores Team",
    location: "RM-C01",
    remarks: "Supplier receipt",
    status: "Posted",
  },
];

function InventoryHistoryPage() {
  const [transactions] =
    useState(initialTransactions);

  const [search, setSearch] =
    useState("");

  const [transactionFilter, setTransactionFilter] =
    useState("All");

  const [stockTypeFilter, setStockTypeFilter] =
    useState("All");

  const [selectedTransaction, setSelectedTransaction] =
    useState(null);

  const summary = useMemo(() => {
    const totalTransactions =
      transactions.length;

    const totalIn =
      transactions.reduce(
        (total, item) =>
          total + item.quantityIn,
        0
      );

    const totalOut =
      transactions.reduce(
        (total, item) =>
          total + item.quantityOut,
        0
      );

    const rawMaterialTransactions =
      transactions.filter(
        (item) =>
          item.stockType ===
          "Raw Material"
      ).length;

    const finishedGoodsTransactions =
      transactions.filter(
        (item) =>
          item.stockType ===
          "Finished Goods"
      ).length;

    return {
      totalTransactions,
      totalIn,
      totalOut,
      rawMaterialTransactions,
      finishedGoodsTransactions,
    };
  }, [transactions]);

  const filteredTransactions =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return transactions.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.item,
              item.batch,
              item.reference,
              item.handledBy,
              item.location,
              item.sourceDestination,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesTransaction =
            transactionFilter === "All" ||
            item.transactionType ===
              transactionFilter;

          const matchesStockType =
            stockTypeFilter === "All" ||
            item.stockType ===
              stockTypeFilter;

          return (
            matchesSearch &&
            matchesTransaction &&
            matchesStockType
          );
        }
      );
    }, [
      transactions,
      search,
      transactionFilter,
      stockTypeFilter,
    ]);

  return (
    <div className="inventory-history-page">
      <section className="inventory-history-header">
        <div>
          <p className="inventory-history-eyebrow">
            Inventory
          </p>

          <h1>
            Inventory History
          </h1>

          <p>
            Review the complete chronological
            audit trail of inventory receipts,
            issues, transfers, production
            movements and stock adjustments.
          </p>
        </div>
      </section>

      <section className="inventory-history-summary-grid">
        <SummaryCard
          icon={<History size={20} />}
          label="Total Transactions"
          value={
            summary.totalTransactions
          }
          detail="Recorded inventory movements"
          type="total"
        />

        <SummaryCard
          icon={
            <ArrowDownToLine
              size={20}
            />
          }
          label="Quantity In"
          value={`${summary.totalIn.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Stock received"
          type="in"
        />

        <SummaryCard
          icon={
            <ArrowUpFromLine
              size={20}
            />
          }
          label="Quantity Out"
          value={`${summary.totalOut.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Stock consumed / moved"
          type="out"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Raw Material"
          value={
            summary.rawMaterialTransactions
          }
          detail="Raw material transactions"
          type="raw"
        />

        <SummaryCard
          icon={<Boxes size={20} />}
          label="Finished Goods"
          value={
            summary.finishedGoodsTransactions
          }
          detail="Finished stock transactions"
          type="finished"
        />
      </section>

      <section className="inventory-history-card">
        <div className="inventory-history-card-header">
          <div>
            <h2>
              Inventory Transaction Log
            </h2>

            <p>
              Full stock movement history
              across inventory operations.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="inventory-history-toolbar">
          <div className="inventory-history-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search transaction, item, batch, reference or user..."
            />
          </div>

          <select
            value={transactionFilter}
            onChange={(event) =>
              setTransactionFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Transactions
            </option>

            <option value="Stock Entry">
              Stock Entry
            </option>

            <option value="Stock Issue">
              Stock Issue
            </option>

            <option value="Stock Transfer">
              Stock Transfer
            </option>

            <option value="Production Receipt">
              Production Receipt
            </option>

            <option value="Manual Adjustment">
              Manual Adjustment
            </option>
          </select>

          <select
            value={stockTypeFilter}
            onChange={(event) =>
              setStockTypeFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Stock Types
            </option>

            <option value="Raw Material">
              Raw Material
            </option>

            <option value="Finished Goods">
              Finished Goods
            </option>
          </select>
        </div>

        <div className="inventory-history-table-wrapper">
          <table className="inventory-history-table">
            <thead>
              <tr>
                <th>Transaction No.</th>
                <th>Date / Time</th>
                <th>Transaction Type</th>
                <th>Stock Type</th>
                <th>Item</th>
                <th>Batch / Lot</th>
                <th>Qty In</th>
                <th>Qty Out</th>
                <th>Balance After</th>
                <th>Source / Destination</th>
                <th>Reference</th>
                <th>Handled By</th>
                <th>Location</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map(
                (item) => (
                  <TransactionRow
                    key={item.id}
                    item={item}
                    onView={() =>
                      setSelectedTransaction(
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

      <section className="inventory-history-flow">
        <div>
          <ArrowDownToLine
            size={17}
          />
          Stock In
        </div>

        <ArrowLeftRight size={17} />

        <div>
          <Warehouse size={17} />
          Inventory Balance
        </div>

        <ArrowLeftRight size={17} />

        <div>
          <ArrowUpFromLine
            size={17}
          />
          Stock Out
        </div>

        <p>
          Every inventory movement should
          eventually create one permanent
          backend transaction so balances
          can always be reconstructed and
          audited.
        </p>
      </section>

      {selectedTransaction && (
        <div
          className="inventory-history-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedTransaction(
                null
              );
            }
          }}
        >
          <div className="inventory-history-modal">
            <div className="inventory-history-modal-header">
              <div>
                <p>
                  INVENTORY TRANSACTION
                </p>

                <h2>
                  {
                    selectedTransaction.id
                  }
                </h2>

                <span>
                  {
                    selectedTransaction.transactionType
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedTransaction(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="inventory-history-modal-body">
              <div className="inventory-history-detail-grid">
                <Detail
                  label="Date"
                  value={
                    selectedTransaction.date
                  }
                />

                <Detail
                  label="Time"
                  value={
                    selectedTransaction.time
                  }
                />

                <Detail
                  label="Transaction Type"
                  value={
                    selectedTransaction.transactionType
                  }
                />

                <Detail
                  label="Stock Type"
                  value={
                    selectedTransaction.stockType
                  }
                />

                <Detail
                  label="Item"
                  value={
                    selectedTransaction.item
                  }
                />

                <Detail
                  label="Batch / Lot"
                  value={
                    selectedTransaction.batch
                  }
                />

                <Detail
                  label="Quantity In"
                  value={`${selectedTransaction.quantityIn} ${selectedTransaction.unit}`}
                />

                <Detail
                  label="Quantity Out"
                  value={`${selectedTransaction.quantityOut} ${selectedTransaction.unit}`}
                />

                <Detail
                  label="Balance After"
                  value={`${selectedTransaction.balanceAfter} ${selectedTransaction.unit}`}
                />

                <Detail
                  label="Source / Destination"
                  value={
                    selectedTransaction.sourceDestination
                  }
                />

                <Detail
                  label="Reference"
                  value={
                    selectedTransaction.reference
                  }
                />

                <Detail
                  label="Handled By"
                  value={
                    selectedTransaction.handledBy
                  }
                />

                <Detail
                  label="Location"
                  value={
                    selectedTransaction.location
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedTransaction.status
                  }
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedTransaction.remarks
                  }
                  full
                />
              </div>
            </div>

            <div className="inventory-history-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedTransaction(
                    null
                  )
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
      className={`inventory-history-summary-card ${type}`}
    >
      <div className="inventory-history-summary-icon">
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

function TransactionRow({
  item,
  onView,
}) {
  const typeClass =
    item.transactionType
      .toLowerCase()
      .replaceAll(" ", "-");

  return (
    <tr>
      <td>
        <strong>{item.id}</strong>
      </td>

      <td>
        <div className="inventory-history-date">
          <strong>{item.date}</strong>
          <span>{item.time}</span>
        </div>
      </td>

      <td>
        <span
          className={`inventory-history-type ${typeClass}`}
        >
          {item.transactionType}
        </span>
      </td>

      <td>{item.stockType}</td>

      <td>
        <strong>{item.item}</strong>
      </td>

      <td>{item.batch}</td>

      <td>
        <span className="inventory-history-in">
          +
          {item.quantityIn.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </span>
      </td>

      <td>
        <span className="inventory-history-out">
          -
          {item.quantityOut.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </span>
      </td>

      <td>
        <strong>
          {item.balanceAfter.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </strong>
      </td>

      <td>
        {item.sourceDestination}
      </td>

      <td>{item.reference}</td>

      <td>{item.handledBy}</td>

      <td>{item.location}</td>

      <td>
        <span className="inventory-history-status">
          {item.status}
        </span>
      </td>

      <td>
        <button
          type="button"
          className="inventory-history-view-button"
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
  full = false,
}) {
  return (
    <div
      className={`inventory-history-detail ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default InventoryHistoryPage;