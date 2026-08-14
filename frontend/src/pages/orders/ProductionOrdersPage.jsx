import { useNavigate } from "react-router-dom";

import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Factory,
  Gauge,
  Layers3,
  PackageCheck,
  Plus,
  RefreshCcw,
  Search,
  TimerReset,
  UserRound,
} from "lucide-react";

import "../../styles/orders/productionOrders.css";

function ProductionOrdersPage() {
  const navigate = useNavigate();

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="production-orders-page">
      <section className="production-orders-header">
        <div>
          <p className="production-orders-eyebrow">
            Orders
          </p>

          <h1>Production Orders</h1>

          <p>
            Track orders that have moved into production,
            machine assignment, progress, priorities, and completion.
          </p>
        </div>

        <div className="production-orders-header-actions">
          <button
            type="button"
            className="production-orders-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="production-orders-primary-button"
            onClick={() =>
              navigate("/home/orders/create")
            }
          >
            <Plus size={16} />
            Create Order
          </button>
        </div>
      </section>

      <section className="production-orders-summary-grid">
        <ProductionSummaryCard
          title="Total Production Orders"
          value="42"
          icon={<Factory size={20} />}
        />

        <ProductionSummaryCard
          title="Scheduled"
          value="11"
          status="scheduled"
          icon={<CalendarClock size={20} />}
        />

        <ProductionSummaryCard
          title="In Production"
          value="19"
          status="production"
          icon={<Gauge size={20} />}
        />

        <ProductionSummaryCard
          title="Completed Today"
          value="8"
          status="completed"
          icon={<CheckCircle2 size={20} />}
        />

        <ProductionSummaryCard
          title="Delayed"
          value="4"
          status="delayed"
          icon={<AlertTriangle size={20} />}
        />
      </section>

      <section className="production-orders-main-grid">
        <div className="production-orders-panel production-status-panel">
          <div className="production-panel-header">
            <div>
              <h2>Production Status</h2>
              <p>
                Current manufacturing workload across all active orders.
              </p>
            </div>

            <button type="button">
              This Week
            </button>
          </div>

          <div className="production-status-content">
            <div className="production-status-donut">
              <div className="production-status-center">
                <strong>42</strong>
                <span>Total</span>
              </div>
            </div>

            <div className="production-status-list">
              <ProductionStatusRow
                label="Scheduled"
                value="11"
                status="scheduled"
              />

              <ProductionStatusRow
                label="In Production"
                value="19"
                status="production"
              />

              <ProductionStatusRow
                label="Quality Check"
                value="5"
                status="quality"
              />

              <ProductionStatusRow
                label="Completed"
                value="3"
                status="completed"
              />

              <ProductionStatusRow
                label="Delayed"
                value="4"
                status="delayed"
              />
            </div>
          </div>
        </div>

        <div className="production-orders-panel machine-load-panel">
          <div className="production-panel-header">
            <div>
              <h2>Machine Load</h2>
              <p>
                Current assignment and capacity status.
              </p>
            </div>
          </div>

          <MachineLoad
            machine="Machine 04"
            product="PP Rod 50mm"
            progress={82}
            status="Running"
          />

          <MachineLoad
            machine="Machine 07"
            product="HDPE Rod 75mm"
            progress={61}
            status="Running"
          />

          <MachineLoad
            machine="Machine 12"
            product="Maintenance"
            progress={0}
            status="Maintenance"
          />

          <MachineLoad
            machine="Machine 15"
            product="Nylon Rod 40mm"
            progress={37}
            status="Running"
          />
        </div>

        <div className="production-orders-panel material-readiness-panel">
          <div className="production-panel-header">
            <div>
              <h2>Material Readiness</h2>
              <p>
                Raw material availability for planned production.
              </p>
            </div>
          </div>

          <MaterialRow
            product="PP Rod 50mm"
            status="Ready"
            detail="PP material available"
          />

          <MaterialRow
            product="HDPE Sheet 10mm"
            status="Ready"
            detail="Material reserved"
          />

          <MaterialRow
            product="Nylon Rod 40mm"
            status="Low"
            detail="Additional material required"
          />

          <MaterialRow
            product="Teflon Rod 30mm"
            status="Pending"
            detail="Awaiting stock confirmation"
          />
        </div>
      </section>

      <section className="production-orders-panel production-orders-table-panel">
        <div className="production-panel-header production-table-header">
          <div>
            <h2>Active Production Orders</h2>
            <p>
              Monitor manufacturing progress for every linked customer order.
            </p>
          </div>

          <div className="production-orders-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search production order, customer or product..."
            />
          </div>
        </div>

        <div className="production-orders-table-wrapper">
          <table className="production-orders-table">
            <thead>
              <tr>
                <th>Production Order</th>
                <th>Sales Order</th>
                <th>Customer</th>
                <th>Product</th>
                <th>HSN</th>
                <th>Specification</th>
                <th>Qty</th>
                <th>Machine</th>
                <th>Shift</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Planned Completion</th>
              </tr>
            </thead>

            <tbody>
              <ProductionOrderRow
                productionOrder="PROD-2026-042"
                salesOrder="ORD-2026-186"
                customer="Sharma Industries"
                product="PP Rod"
                hsn="3916"
                specification="50mm"
                quantity="5.2 MT"
                machine="Machine 04"
                shift="Shift A"
                priority="Critical"
                priorityClass="critical"
                status="In Production"
                statusClass="production"
                progress={82}
                completion="08 Aug 2026"
              />

              <ProductionOrderRow
                productionOrder="PROD-2026-041"
                salesOrder="ORD-2026-181"
                customer="Narmada Traders"
                product="HDPE Sheet"
                hsn="3920"
                specification="10mm"
                quantity="3.8 MT"
                machine="Machine 07"
                shift="Shift B"
                priority="Urgent"
                priorityClass="urgent"
                status="In Production"
                statusClass="production"
                progress={61}
                completion="09 Aug 2026"
              />

              <ProductionOrderRow
                productionOrder="PROD-2026-040"
                salesOrder="ORD-2026-174"
                customer="Kohinoor Corp."
                product="Nylon Rod"
                hsn="3916"
                specification="40mm"
                quantity="2.5 MT"
                machine="Machine 15"
                shift="Shift A"
                priority="High"
                priorityClass="high"
                status="Scheduled"
                statusClass="scheduled"
                progress={37}
                completion="10 Aug 2026"
              />

              <ProductionOrderRow
                productionOrder="PROD-2026-039"
                salesOrder="ORD-2026-169"
                customer="Prime Polymer"
                product="Teflon Rod"
                hsn="3916"
                specification="30mm"
                quantity="1.9 MT"
                machine="Machine 09"
                shift="Shift C"
                priority="Normal"
                priorityClass="normal"
                status="Quality Check"
                statusClass="quality"
                progress={94}
                completion="08 Aug 2026"
              />

              <ProductionOrderRow
                productionOrder="PROD-2026-038"
                salesOrder="ORD-2026-163"
                customer="Galaxy Engineering"
                product="HDPE Rod"
                hsn="3916"
                specification="75mm"
                quantity="6.4 MT"
                machine="Machine 11"
                shift="Shift B"
                priority="High"
                priorityClass="high"
                status="Delayed"
                statusClass="delayed"
                progress={48}
                completion="07 Aug 2026"
              />
            </tbody>
          </table>
        </div>
      </section>

      <section className="production-orders-bottom-grid">
        <div className="production-orders-panel">
          <div className="production-panel-header">
            <div>
              <h2>Production Alerts</h2>
              <p>
                Issues requiring supervisor attention.
              </p>
            </div>
          </div>

          <ProductionAlert
            icon={<AlertTriangle size={17} />}
            title="Machine 12 Maintenance"
            detail="Machine unavailable until maintenance is completed."
            status="danger"
          />

          <ProductionAlert
            icon={<TimerReset size={17} />}
            title="PROD-2026-038 Delayed"
            detail="Completion has crossed the planned date."
            status="warning"
          />

          <ProductionAlert
            icon={<Layers3 size={17} />}
            title="Nylon Material Running Low"
            detail="Replenishment may be required for upcoming orders."
            status="warning"
          />
        </div>

        <div className="production-orders-panel">
          <div className="production-panel-header">
            <div>
              <h2>Shift Overview</h2>
              <p>
                Current workload distribution by shift.
              </p>
            </div>
          </div>

          <ShiftRow
            shift="Shift A"
            operators="12 Operators"
            machines="7 Machines"
            status="Active"
          />

          <ShiftRow
            shift="Shift B"
            operators="9 Operators"
            machines="6 Machines"
            status="Active"
          />

          <ShiftRow
            shift="Shift C"
            operators="6 Operators"
            machines="4 Machines"
            status="Upcoming"
          />
        </div>
      </section>
    </div>
  );
}

function ProductionSummaryCard({
  title,
  value,
  icon,
  status = "default",
}) {
  return (
    <div className={`production-summary-card ${status}`}>
      <div className="production-summary-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

function ProductionStatusRow({
  label,
  value,
  status,
}) {
  return (
    <div className="production-status-row">
      <div>
        <span
          className={`production-status-dot ${status}`}
        ></span>

        {label}
      </div>

      <strong>{value}</strong>
    </div>
  );
}

function MachineLoad({
  machine,
  product,
  progress,
  status,
}) {
  return (
    <div className="machine-load-row">
      <div className="machine-load-top">
        <div>
          <h4>{machine}</h4>
          <p>{product}</p>
        </div>

        <span
          className={`machine-status ${status
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {status}
        </span>
      </div>

      {status !== "Maintenance" && (
        <>
          <div className="machine-progress-track">
            <div
              className="machine-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>
          </div>

          <small>{progress}% Complete</small>
        </>
      )}
    </div>
  );
}

function MaterialRow({
  product,
  status,
  detail,
}) {
  return (
    <div className="material-readiness-row">
      <div className="material-readiness-icon">
        <PackageCheck size={17} />
      </div>

      <div>
        <h4>{product}</h4>
        <p>{detail}</p>
      </div>

      <span
        className={`material-status ${status.toLowerCase()}`}
      >
        {status}
      </span>
    </div>
  );
}

function ProductionOrderRow({
  productionOrder,
  salesOrder,
  customer,
  product,
  hsn,
  specification,
  quantity,
  machine,
  shift,
  priority,
  priorityClass,
  status,
  statusClass,
  progress,
  completion,
}) {
  return (
    <tr>
      <td>
        <strong>{productionOrder}</strong>
      </td>

      <td>{salesOrder}</td>
      <td>{customer}</td>
      <td>{product}</td>
      <td>{hsn}</td>
      <td>{specification}</td>
      <td>{quantity}</td>
      <td>{machine}</td>
      <td>{shift}</td>

      <td>
        <span
          className={`production-priority ${priorityClass}`}
        >
          {priority}
        </span>
      </td>

      <td>
        <span
          className={`production-order-status ${statusClass}`}
        >
          {status}
        </span>
      </td>

      <td>
        <div className="table-progress">
          <div className="table-progress-track">
            <div
              className="table-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>
          </div>

          <span>{progress}%</span>
        </div>
      </td>

      <td>{completion}</td>
    </tr>
  );
}

function ProductionAlert({
  icon,
  title,
  detail,
  status,
}) {
  return (
    <div className="production-alert-row">
      <div className={`production-alert-icon ${status}`}>
        {icon}
      </div>

      <div>
        <h4>{title}</h4>
        <p>{detail}</p>
      </div>
    </div>
  );
}

function ShiftRow({
  shift,
  operators,
  machines,
  status,
}) {
  return (
    <div className="shift-overview-row">
      <div className="shift-icon">
        <UserRound size={17} />
      </div>

      <div>
        <h4>{shift}</h4>
        <p>
          {operators} · {machines}
        </p>
      </div>

      <span
        className={`shift-status ${status.toLowerCase()}`}
      >
        {status}
      </span>
    </div>
  );
}

export default ProductionOrdersPage;