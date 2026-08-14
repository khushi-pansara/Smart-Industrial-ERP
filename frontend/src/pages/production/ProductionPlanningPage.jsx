import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Factory,
  PackageCheck,
  Plus,
  RefreshCcw,
  Search,
  X,
} from "lucide-react";

import "../../styles/production/productionPlanning.css";

const initialProductionOrders = [
  {
    id: "PO-PRD-1001",
    orderNo: "ORD-2026-201",
    customer: "Apex Engineering",
    product: "PP Rod 60mm",
    material: "Polypropylene",
    quantity: "4.8 MT",
    deliveryDate: "2026-08-16",
    priority: "Critical",
    materialStatus: "Ready",
    planningStatus: "Pending",
  },
  {
    id: "PO-PRD-1002",
    orderNo: "ORD-2026-198",
    customer: "Prime Polymer",
    product: "HDPE Rod 90mm",
    material: "HDPE",
    quantity: "6.2 MT",
    deliveryDate: "2026-08-17",
    priority: "Urgent",
    materialStatus: "Partial",
    planningStatus: "Pending",
  },
  {
    id: "PO-PRD-1003",
    orderNo: "ORD-2026-194",
    customer: "Galaxy Engineering",
    product: "Nylon Rod 45mm",
    material: "Nylon",
    quantity: "2.7 MT",
    deliveryDate: "2026-08-18",
    priority: "High",
    materialStatus: "Ready",
    planningStatus: "Planned",
  },
  {
    id: "PO-PRD-1004",
    orderNo: "ORD-2026-190",
    customer: "Sharma Industries",
    product: "PP Sheet 8mm",
    material: "Polypropylene",
    quantity: "3.9 MT",
    deliveryDate: "2026-08-19",
    priority: "Normal",
    materialStatus: "Ready",
    planningStatus: "Planned",
  },
];

const initialPlans = [
  {
    id: "PLAN-1001",
    orderNo: "ORD-2026-194",
    customer: "Galaxy Engineering",
    product: "Nylon Rod 45mm",
    planDate: "2026-08-15",
    shift: "Shift 1",
    targetOutput: "1.4 MT",
    materialStatus: "Ready",
    priority: "High",
    status: "Planned",
  },
  {
    id: "PLAN-1002",
    orderNo: "ORD-2026-190",
    customer: "Sharma Industries",
    product: "PP Sheet 8mm",
    planDate: "2026-08-15",
    shift: "Shift 2",
    targetOutput: "2.0 MT",
    materialStatus: "Ready",
    priority: "Normal",
    status: "Planned",
  },
];

const createEmptyPlan = () => ({
  orderNo: "",
  customer: "",
  product: "",
  material: "",
  totalQuantity: "",
  planDate: "",
  shift: "Shift 1",
  targetOutput: "",
  materialStatus: "Ready",
  priority: "Normal",
  supervisor: "",
  notes: "",
});

function ProductionPlanningPage() {
  const [productionOrders, setProductionOrders] =
    useState(initialProductionOrders);

  const [plans, setPlans] =
    useState(initialPlans);

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [planningFilter, setPlanningFilter] =
    useState("All");

  const [showPlanModal, setShowPlanModal] =
    useState(false);

  const [planForm, setPlanForm] =
    useState(createEmptyPlan());

  const [message, setMessage] =
    useState(null);

  const pendingCount = useMemo(
    () =>
      productionOrders.filter(
        (order) =>
          order.planningStatus === "Pending"
      ).length,
    [productionOrders]
  );

  const plannedCount = useMemo(
    () =>
      productionOrders.filter(
        (order) =>
          order.planningStatus === "Planned"
      ).length,
    [productionOrders]
  );

  const urgentCount = useMemo(
    () =>
      productionOrders.filter(
        (order) =>
          order.priority === "Urgent" ||
          order.priority === "Critical"
      ).length,
    [productionOrders]
  );

  const materialReadyCount = useMemo(
    () =>
      productionOrders.filter(
        (order) =>
          order.materialStatus === "Ready"
      ).length,
    [productionOrders]
  );

  const filteredOrders = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return productionOrders.filter(
      (order) => {
        const matchesSearch =
          !query ||
          order.orderNo
            .toLowerCase()
            .includes(query) ||
          order.customer
            .toLowerCase()
            .includes(query) ||
          order.product
            .toLowerCase()
            .includes(query) ||
          order.material
            .toLowerCase()
            .includes(query);

        const matchesPriority =
          priorityFilter === "All" ||
          order.priority === priorityFilter;

        const matchesPlanning =
          planningFilter === "All" ||
          order.planningStatus ===
            planningFilter;

        return (
          matchesSearch &&
          matchesPriority &&
          matchesPlanning
        );
      }
    );
  }, [
    productionOrders,
    search,
    priorityFilter,
    planningFilter,
  ]);

  const handlePlanChange = (
    field,
    value
  ) => {
    setPlanForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleOrderSelection = (
    orderNo
  ) => {
    const selected =
      productionOrders.find(
        (order) =>
          order.orderNo === orderNo
      );

    setPlanForm((current) => ({
      ...current,
      orderNo,
      customer:
        selected?.customer || "",
      product:
        selected?.product || "",
      material:
        selected?.material || "",
      totalQuantity:
        selected?.quantity || "",
      materialStatus:
        selected?.materialStatus ||
        "Ready",
      priority:
        selected?.priority || "Normal",
    }));
  };

  const handleOpenPlan = (
    order = null
  ) => {
    setMessage(null);

    if (order) {
      setPlanForm({
        ...createEmptyPlan(),
        orderNo: order.orderNo,
        customer: order.customer,
        product: order.product,
        material: order.material,
        totalQuantity: order.quantity,
        materialStatus:
          order.materialStatus,
        priority: order.priority,
      });
    } else {
      setPlanForm(
        createEmptyPlan()
      );
    }

    setShowPlanModal(true);
  };

  const handleClosePlan = () => {
    setShowPlanModal(false);
  };

  const handleCreatePlan = () => {
    if (!planForm.orderNo) {
      setMessage({
        type: "error",
        text:
          "Please select a production order.",
      });

      return;
    }

    if (!planForm.planDate) {
      setMessage({
        type: "error",
        text:
          "Please select a production date.",
      });

      return;
    }

    if (!planForm.targetOutput.trim()) {
      setMessage({
        type: "error",
        text:
          "Please enter target output.",
      });

      return;
    }

    const newPlan = {
      id: `PLAN-${Date.now()}`,
      orderNo: planForm.orderNo,
      customer: planForm.customer,
      product: planForm.product,
      planDate: planForm.planDate,
      shift: planForm.shift,
      targetOutput:
        planForm.targetOutput,
      materialStatus:
        planForm.materialStatus,
      priority: planForm.priority,
      status: "Planned",
    };

    setPlans((current) => [
      newPlan,
      ...current,
    ]);

    setProductionOrders(
      (current) =>
        current.map((order) =>
          order.orderNo ===
          planForm.orderNo
            ? {
                ...order,
                planningStatus:
                  "Planned",
              }
            : order
        )
    );

    setShowPlanModal(false);

    setPlanForm(
      createEmptyPlan()
    );

    setMessage({
      type: "success",
      text:
        "Production plan created successfully.",
    });
  };

  const resetFilters = () => {
    setSearch("");
    setPriorityFilter("All");
    setPlanningFilter("All");
  };

  return (
    <div className="production-planning-page">
      {/* HEADER */}

      <section className="production-planning-header">
        <div>
          <p className="production-planning-eyebrow">
            Production
          </p>

          <h1>
            Production Planning
          </h1>

          <p>
            Convert production orders into
            scheduled plans based on priority,
            material readiness, date, shift
            and target output.
          </p>
        </div>

        <div className="production-planning-header-actions">
          <button
            type="button"
            className="production-planning-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="production-planning-primary-button"
            onClick={() =>
              handleOpenPlan()
            }
          >
            <Plus size={16} />
            Create Plan
          </button>
        </div>
      </section>

      {/* MESSAGE */}

      {message && (
        <div
          className={`production-planning-message ${message.type}`}
        >
          {message.type ===
          "success" ? (
            <CheckCircle2
              size={18}
            />
          ) : (
            <AlertTriangle
              size={18}
            />
          )}

          <span>{message.text}</span>

          <button
            type="button"
            onClick={() =>
              setMessage(null)
            }
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* SUMMARY */}

      <section className="production-planning-summary-grid">
        <PlanningSummaryCard
          icon={
            <ClipboardList
              size={20}
            />
          }
          title="Pending Planning"
          value={pendingCount}
          detail="Awaiting production plan"
          type="pending"
        />

        <PlanningSummaryCard
          icon={
            <CalendarDays
              size={20}
            />
          }
          title="Planned Orders"
          value={plannedCount}
          detail="Already scheduled"
          type="planned"
        />

        <PlanningSummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          title="Urgent / Critical"
          value={urgentCount}
          detail="High priority planning"
          type="urgent"
        />

        <PlanningSummaryCard
          icon={
            <PackageCheck
              size={20}
            />
          }
          title="Material Ready"
          value={materialReadyCount}
          detail="Ready for production"
          type="ready"
        />
      </section>

      {/* ORDERS TO PLAN */}

      <section className="production-planning-card">
        <div className="production-planning-card-header">
          <div className="production-planning-card-icon">
            <ClipboardList
              size={19}
            />
          </div>

          <div>
            <h2>
              Production Orders
            </h2>

            <p>
              Review and convert orders
              into production plans.
            </p>
          </div>
        </div>

        <div className="production-planning-toolbar">
          <div className="production-planning-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search order, customer, product or material..."
            />
          </div>

          <PlanningFilter
            value={priorityFilter}
            onChange={
              setPriorityFilter
            }
          >
            <option value="All">
              All Priorities
            </option>
            <option value="Normal">
              Normal
            </option>
            <option value="High">
              High
            </option>
            <option value="Urgent">
              Urgent
            </option>
            <option value="Critical">
              Critical
            </option>
          </PlanningFilter>

          <PlanningFilter
            value={planningFilter}
            onChange={
              setPlanningFilter
            }
          >
            <option value="All">
              All Planning Status
            </option>
            <option value="Pending">
              Pending
            </option>
            <option value="Planned">
              Planned
            </option>
          </PlanningFilter>

          <button
            type="button"
            className="production-planning-reset-button"
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>

        <div className="production-planning-table-wrapper">
          <table className="production-planning-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Material</th>
                <th>Qty</th>
                <th>Delivery Date</th>
                <th>Priority</th>
                <th>Material</th>
                <th>Planning Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map(
                (order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>
                        {order.orderNo}
                      </strong>
                    </td>

                    <td>
                      {order.customer}
                    </td>

                    <td>
                      {order.product}
                    </td>

                    <td>
                      {order.material}
                    </td>

                    <td>
                      {order.quantity}
                    </td>

                    <td>
                      {
                        order.deliveryDate
                      }
                    </td>

                    <td>
                      <PriorityBadge
                        priority={
                          order.priority
                        }
                      />
                    </td>

                    <td>
                      <MaterialBadge
                        status={
                          order.materialStatus
                        }
                      />
                    </td>

                    <td>
                      <PlanningStatusBadge
                        status={
                          order.planningStatus
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="production-planning-plan-button"
                        onClick={() =>
                          handleOpenPlan(
                            order
                          )
                        }
                      >
                        {order.planningStatus ===
                        "Planned"
                          ? "Edit Plan"
                          : "Create Plan"}
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CURRENT PLAN */}

      <section className="production-planning-card">
        <div className="production-planning-card-header">
          <div className="production-planning-card-icon">
            <Factory size={19} />
          </div>

          <div>
            <h2>
              Current Production Plan
            </h2>

            <p>
              Scheduled production activity
              ready for machine allocation.
            </p>
          </div>
        </div>

        <div className="production-plan-grid">
          {plans.map((plan) => (
            <ProductionPlanCard
              key={plan.id}
              plan={plan}
            />
          ))}
        </div>
      </section>

      {/* CREATE PLAN MODAL */}

      {showPlanModal && (
        <div
          className="production-plan-modal-backdrop"
          onClick={handleClosePlan}
        >
          <div
            className="production-plan-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="production-plan-modal-header">
              <div>
                <p>
                  PRODUCTION PLANNING
                </p>

                <h2>
                  Create Production Plan
                </h2>

                <span>
                  Schedule output before
                  machine allocation.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  handleClosePlan
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="production-plan-modal-body">
              <div className="production-plan-section">
                <div className="production-plan-section-heading">
                  <div>
                    <ClipboardList
                      size={18}
                    />
                  </div>

                  <section>
                    <h3>
                      Production Order
                    </h3>

                    <p>
                      Select the order that
                      needs to be scheduled.
                    </p>
                  </section>
                </div>

                <div className="production-plan-form-grid">
                  <PlanField
                    label="Production Order"
                    required
                    full
                  >
                    <select
                      value={
                        planForm.orderNo
                      }
                      onChange={(event) =>
                        handleOrderSelection(
                          event.target
                            .value
                        )
                      }
                    >
                      <option value="">
                        Select production order
                      </option>

                      {productionOrders.map(
                        (order) => (
                          <option
                            key={
                              order.id
                            }
                            value={
                              order.orderNo
                            }
                          >
                            {
                              order.orderNo
                            }{" "}
                            —{" "}
                            {
                              order.customer
                            }
                          </option>
                        )
                      )}
                    </select>
                  </PlanField>

                  <PlanField label="Customer">
                    <input
                      type="text"
                      value={
                        planForm.customer
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </PlanField>

                  <PlanField label="Total Quantity">
                    <input
                      type="text"
                      value={
                        planForm.totalQuantity
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </PlanField>

                  <PlanField
                    label="Product"
                    full
                  >
                    <input
                      type="text"
                      value={
                        planForm.product
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </PlanField>

                  <PlanField
                    label="Material"
                    full
                  >
                    <input
                      type="text"
                      value={
                        planForm.material
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </PlanField>
                </div>
              </div>

              <div className="production-plan-section">
                <div className="production-plan-section-heading">
                  <div>
                    <CalendarDays
                      size={18}
                    />
                  </div>

                  <section>
                    <h3>
                      Schedule
                    </h3>

                    <p>
                      Define date, shift and
                      planned output.
                    </p>
                  </section>
                </div>

                <div className="production-plan-form-grid">
                  <PlanField
                    label="Production Date"
                    required
                  >
                    <input
                      type="date"
                      value={
                        planForm.planDate
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "planDate",
                          event.target
                            .value
                        )
                      }
                    />
                  </PlanField>

                  <PlanField label="Shift">
                    <select
                      value={
                        planForm.shift
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "shift",
                          event.target
                            .value
                        )
                      }
                    >
                      <option>
                        Shift 1
                      </option>
                      <option>
                        Shift 2
                      </option>
                      <option>
                        Shift 3
                      </option>
                      <option>
                        General
                      </option>
                    </select>
                  </PlanField>

                  <PlanField
                    label="Target Output"
                    required
                  >
                    <input
                      type="text"
                      value={
                        planForm.targetOutput
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "targetOutput",
                          event.target
                            .value
                        )
                      }
                      placeholder="Example: 2.5 MT"
                    />
                  </PlanField>

                  <PlanField label="Priority">
                    <select
                      value={
                        planForm.priority
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "priority",
                          event.target
                            .value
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
                  </PlanField>
                </div>
              </div>

              <div className="production-plan-section">
                <div className="production-plan-section-heading">
                  <div>
                    <PackageCheck
                      size={18}
                    />
                  </div>

                  <section>
                    <h3>
                      Readiness & Assignment
                    </h3>

                    <p>
                      Confirm raw-material
                      readiness and planning
                      responsibility.
                    </p>
                  </section>
                </div>

                <div className="production-plan-form-grid">
                  <PlanField label="Material Readiness">
                    <select
                      value={
                        planForm.materialStatus
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "materialStatus",
                          event.target
                            .value
                        )
                      }
                    >
                      <option>
                        Ready
                      </option>
                      <option>
                        Partial
                      </option>
                      <option>
                        Not Ready
                      </option>
                    </select>
                  </PlanField>

                  <PlanField label="Supervisor">
                    <input
                      type="text"
                      value={
                        planForm.supervisor
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "supervisor",
                          event.target
                            .value
                        )
                      }
                      placeholder="Planning / production supervisor"
                    />
                  </PlanField>

                  <PlanField
                    label="Planning Notes"
                    full
                  >
                    <textarea
                      value={
                        planForm.notes
                      }
                      onChange={(event) =>
                        handlePlanChange(
                          "notes",
                          event.target
                            .value
                        )
                      }
                      placeholder="Special production sequence, material instructions, priority notes..."
                    />
                  </PlanField>
                </div>
              </div>
            </div>

            <div className="production-plan-modal-footer">
              <button
                type="button"
                className="production-plan-cancel-button"
                onClick={
                  handleClosePlan
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="production-plan-save-button"
                onClick={
                  handleCreatePlan
                }
              >
                <CheckCircle2
                  size={16}
                />
                Confirm Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PlanningSummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`production-planning-summary-card ${type}`}
    >
      <div className="production-planning-summary-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function PlanningFilter({
  value,
  onChange,
  children,
}) {
  return (
    <div className="production-planning-filter">
      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        {children}
      </select>

      <ChevronDown size={14} />
    </div>
  );
}

function PlanField({
  label,
  required,
  full,
  children,
}) {
  return (
    <label
      className={`production-plan-field ${
        full ? "full" : ""
      }`}
    >
      <span>
        {label}

        {required && (
          <strong>*</strong>
        )}
      </span>

      {children}
    </label>
  );
}

function PriorityBadge({
  priority,
}) {
  return (
    <span
      className={`production-planning-priority ${priority.toLowerCase()}`}
    >
      {priority}
    </span>
  );
}

function MaterialBadge({
  status,
}) {
  return (
    <span
      className={`production-material-status ${status
        .toLowerCase()
        .replaceAll(" ", "-")}`}
    >
      {status}
    </span>
  );
}

function PlanningStatusBadge({
  status,
}) {
  return (
    <span
      className={`production-planning-status ${status.toLowerCase()}`}
    >
      {status}
    </span>
  );
}

function ProductionPlanCard({
  plan,
}) {
  return (
    <div className="production-plan-card">
      <div className="production-plan-card-top">
        <div>
          <span>{plan.id}</span>

          <strong>
            {plan.orderNo}
          </strong>
        </div>

        <PlanningStatusBadge
          status={plan.status}
        />
      </div>

      <h4>{plan.customer}</h4>

      <p>{plan.product}</p>

      <div className="production-plan-card-details">
        <PlanDetail
          label="Production Date"
          value={plan.planDate}
        />

        <PlanDetail
          label="Shift"
          value={plan.shift}
        />

        <PlanDetail
          label="Target"
          value={plan.targetOutput}
        />

        <PlanDetail
          label="Material"
          value={plan.materialStatus}
        />
      </div>
    </div>
  );
}

function PlanDetail({
  label,
  value,
}) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default ProductionPlanningPage;