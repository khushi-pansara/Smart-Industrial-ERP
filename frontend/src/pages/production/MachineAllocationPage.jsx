import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Factory,
  Gauge,
  Plus,
  RefreshCcw,
  Search,
  Settings2,
  UserRound,
  Wrench,
  X,
} from "lucide-react";

import "../../styles/production/machineAllocation.css";

const initialMachines = [
  {
    id: "M-01",
    name: "Machine 01",
    type: "Extrusion",
    status: "Running",
    currentJob: "ORD-2026-186",
    product: "PP Rod 50mm",
    operator: "Rakesh",
    shift: "Shift 1",
    capacity: "High",
    nextAvailable: "Today 4:30 PM",
  },
  {
    id: "M-02",
    name: "Machine 02",
    type: "Extrusion",
    status: "Running",
    currentJob: "ORD-2026-177",
    product: "HDPE Rod 75mm",
    operator: "Mahesh",
    shift: "Shift 1",
    capacity: "High",
    nextAvailable: "Today 6:15 PM",
  },
  {
    id: "M-03",
    name: "Machine 03",
    type: "Extrusion",
    status: "Idle",
    currentJob: "-",
    product: "Available",
    operator: "-",
    shift: "-",
    capacity: "Medium",
    nextAvailable: "Available Now",
  },
  {
    id: "M-04",
    name: "Machine 04",
    type: "Extrusion",
    status: "Idle",
    currentJob: "-",
    product: "Available",
    operator: "-",
    shift: "-",
    capacity: "Medium",
    nextAvailable: "Available Now",
  },
  {
    id: "M-05",
    name: "Machine 05",
    type: "Extrusion",
    status: "Running",
    currentJob: "ORD-2026-170",
    product: "Nylon Rod 40mm",
    operator: "Suresh",
    shift: "Shift 2",
    capacity: "Medium",
    nextAvailable: "Tomorrow 10:00 AM",
  },
  {
    id: "M-06",
    name: "Machine 06",
    type: "Extrusion",
    status: "Maintenance",
    currentJob: "-",
    product: "Heating Zone Inspection",
    operator: "-",
    shift: "-",
    capacity: "High",
    nextAvailable: "Maintenance",
  },
];

const initialPlans = [
  {
    id: "PLAN-2001",
    orderNo: "ORD-2026-201",
    customer: "Apex Engineering",
    product: "PP Rod 60mm",
    material: "Polypropylene",
    quantity: "4.8 MT",
    priority: "Critical",
    productionDate: "2026-08-16",
    shift: "Shift 1",
    suggestedMachine: "Machine 03",
    status: "Waiting Allocation",
  },
  {
    id: "PLAN-2002",
    orderNo: "ORD-2026-198",
    customer: "Prime Polymer",
    product: "HDPE Rod 90mm",
    material: "HDPE",
    quantity: "6.2 MT",
    priority: "Urgent",
    productionDate: "2026-08-17",
    shift: "Shift 1",
    suggestedMachine: "Machine 04",
    status: "Waiting Allocation",
  },
  {
    id: "PLAN-2003",
    orderNo: "ORD-2026-194",
    customer: "Galaxy Engineering",
    product: "Nylon Rod 45mm",
    material: "Nylon",
    quantity: "2.7 MT",
    priority: "High",
    productionDate: "2026-08-18",
    shift: "Shift 2",
    suggestedMachine: "Machine 05",
    status: "Waiting Allocation",
  },
];

const initialAllocations = [
  {
    id: "ALLOC-1001",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    product: "PP Rod 50mm",
    machine: "Machine 01",
    operator: "Rakesh",
    shift: "Shift 1",
    startTime: "08:00 AM",
    expectedCompletion: "04:30 PM",
    priority: "Critical",
    status: "Running",
  },
  {
    id: "ALLOC-1002",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    product: "HDPE Rod 75mm",
    machine: "Machine 02",
    operator: "Mahesh",
    shift: "Shift 1",
    startTime: "09:15 AM",
    expectedCompletion: "06:15 PM",
    priority: "Urgent",
    status: "Running",
  },
];

const createEmptyAllocation = () => ({
  planId: "",
  orderNo: "",
  customer: "",
  product: "",
  machine: "",
  operator: "",
  shift: "Shift 1",
  startTime: "",
  expectedCompletion: "",
  notes: "",
});

function MachineAllocationPage() {
  const [machines] = useState(initialMachines);
  const [plans, setPlans] = useState(initialPlans);
  const [allocations, setAllocations] =
    useState(initialAllocations);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showAllocationModal, setShowAllocationModal] =
    useState(false);

  const [allocationForm, setAllocationForm] =
    useState(createEmptyAllocation());

  const [message, setMessage] =
    useState(null);

  const availableMachines = useMemo(
    () =>
      machines.filter(
        (machine) =>
          machine.status === "Idle"
      ).length,
    [machines]
  );

  const runningMachines = useMemo(
    () =>
      machines.filter(
        (machine) =>
          machine.status === "Running"
      ).length,
    [machines]
  );

  const maintenanceMachines = useMemo(
    () =>
      machines.filter(
        (machine) =>
          machine.status === "Maintenance"
      ).length,
    [machines]
  );

  const waitingPlans = plans.length;

  const filteredMachines = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return machines.filter(
      (machine) => {
        const matchesSearch =
          !query ||
          machine.name
            .toLowerCase()
            .includes(query) ||
          machine.currentJob
            .toLowerCase()
            .includes(query) ||
          machine.product
            .toLowerCase()
            .includes(query) ||
          machine.operator
            .toLowerCase()
            .includes(query);

        const matchesStatus =
          statusFilter === "All" ||
          machine.status ===
            statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );
  }, [
    machines,
    search,
    statusFilter,
  ]);

  const handleAllocationChange = (
    field,
    value
  ) => {
    setAllocationForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const handlePlanSelection = (
    planId
  ) => {
    const selected =
      plans.find(
        (plan) =>
          plan.id === planId
      );

    setAllocationForm(
      (current) => ({
        ...current,
        planId,
        orderNo:
          selected?.orderNo || "",
        customer:
          selected?.customer || "",
        product:
          selected?.product || "",
        machine:
          selected?.suggestedMachine ||
          "",
        shift:
          selected?.shift ||
          "Shift 1",
      })
    );
  };

  const handleOpenAllocation = (
    plan = null
  ) => {
    setMessage(null);

    if (plan) {
      setAllocationForm({
        ...createEmptyAllocation(),
        planId: plan.id,
        orderNo: plan.orderNo,
        customer: plan.customer,
        product: plan.product,
        machine:
          plan.suggestedMachine || "",
        shift:
          plan.shift || "Shift 1",
      });
    } else {
      setAllocationForm(
        createEmptyAllocation()
      );
    }

    setShowAllocationModal(true);
  };

  const handleCloseAllocation =
    () => {
      setShowAllocationModal(false);
    };

  const handleConfirmAllocation =
    () => {
      if (!allocationForm.planId) {
        setMessage({
          type: "error",
          text:
            "Please select a production plan.",
        });

        return;
      }

      if (!allocationForm.machine) {
        setMessage({
          type: "error",
          text:
            "Please select a machine.",
        });

        return;
      }

      if (
        !allocationForm.operator.trim()
      ) {
        setMessage({
          type: "error",
          text:
            "Please enter operator name.",
        });

        return;
      }

      if (
        !allocationForm.startTime
      ) {
        setMessage({
          type: "error",
          text:
            "Please select expected start time.",
        });

        return;
      }

      const selectedPlan =
        plans.find(
          (plan) =>
            plan.id ===
            allocationForm.planId
        );

      const newAllocation = {
        id: `ALLOC-${Date.now()}`,
        orderNo:
          allocationForm.orderNo,
        customer:
          allocationForm.customer,
        product:
          allocationForm.product,
        machine:
          allocationForm.machine,
        operator:
          allocationForm.operator,
        shift:
          allocationForm.shift,
        startTime:
          allocationForm.startTime,
        expectedCompletion:
          allocationForm.expectedCompletion ||
          "Not set",
        priority:
          selectedPlan?.priority ||
          "Normal",
        status: "Allocated",
      };

      setAllocations(
        (current) => [
          newAllocation,
          ...current,
        ]
      );

      setPlans((current) =>
        current.filter(
          (plan) =>
            plan.id !==
            allocationForm.planId
        )
      );

      setShowAllocationModal(false);

      setAllocationForm(
        createEmptyAllocation()
      );

      setMessage({
        type: "success",
        text:
          "Machine allocated successfully.",
      });
    };

  return (
    <div className="machine-allocation-page">
      {/* HEADER */}

      <section className="machine-allocation-header">
        <div>
          <p className="machine-allocation-eyebrow">
            Production
          </p>

          <h1>
            Machine Allocation
          </h1>

          <p>
            Allocate planned production
            jobs to suitable machines,
            operators and shifts while
            monitoring machine availability.
          </p>
        </div>

        <div className="machine-allocation-header-actions">
          <button
            type="button"
            className="machine-allocation-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="machine-allocation-primary-button"
            onClick={() =>
              handleOpenAllocation()
            }
          >
            <Plus size={16} />
            Allocate Machine
          </button>
        </div>
      </section>

      {/* MESSAGE */}

      {message && (
        <div
          className={`machine-allocation-message ${message.type}`}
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

          <span>
            {message.text}
          </span>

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

      <section className="machine-allocation-summary-grid">
        <AllocationSummaryCard
          icon={<Factory size={20} />}
          title="Available Machines"
          value={availableMachines}
          detail="Ready for allocation"
          type="available"
        />

        <AllocationSummaryCard
          icon={<Gauge size={20} />}
          title="Machines Running"
          value={runningMachines}
          detail="Currently producing"
          type="running"
        />

        <AllocationSummaryCard
          icon={<Wrench size={20} />}
          title="Maintenance"
          value={maintenanceMachines}
          detail="Unavailable machines"
          type="maintenance"
        />

        <AllocationSummaryCard
          icon={<Clock3 size={20} />}
          title="Waiting Allocation"
          value={waitingPlans}
          detail="Production plans pending"
          type="waiting"
        />
      </section>

      {/* MACHINE AVAILABILITY */}

      <section className="machine-allocation-card">
        <div className="machine-allocation-card-header">
          <div className="machine-allocation-card-icon">
            <Factory size={19} />
          </div>

          <div>
            <h2>
              Machine Availability
            </h2>

            <p>
              Current status and capacity
              across production machines.
            </p>
          </div>
        </div>

        <div className="machine-allocation-toolbar">
          <div className="machine-allocation-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search machine, order, product or operator..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Idle">
              Idle
            </option>

            <option value="Running">
              Running
            </option>

            <option value="Maintenance">
              Maintenance
            </option>
          </select>
        </div>

        <div className="machine-allocation-machine-grid">
          {filteredMachines.map(
            (machine) => (
              <MachineAvailabilityCard
                key={machine.id}
                machine={machine}
              />
            )
          )}
        </div>
      </section>

      {/* WAITING PLANS */}

      <section className="machine-allocation-card">
        <div className="machine-allocation-card-header">
          <div className="machine-allocation-card-icon">
            <Settings2 size={19} />
          </div>

          <div>
            <h2>
              Production Plans Waiting for Allocation
            </h2>

            <p>
              Assign approved plans to
              suitable production machines.
            </p>
          </div>
        </div>

        <div className="machine-allocation-plan-grid">
          {plans.length === 0 ? (
            <div className="machine-allocation-empty">
              <CheckCircle2
                size={24}
              />

              <strong>
                All plans allocated
              </strong>

              <p>
                No production plans are
                currently waiting for a machine.
              </p>
            </div>
          ) : (
            plans.map((plan) => (
              <WaitingPlanCard
                key={plan.id}
                plan={plan}
                onAllocate={() =>
                  handleOpenAllocation(
                    plan
                  )
                }
              />
            ))
          )}
        </div>
      </section>

      {/* CURRENT ALLOCATIONS */}

      <section className="machine-allocation-card">
        <div className="machine-allocation-card-header">
          <div className="machine-allocation-card-icon">
            <Gauge size={19} />
          </div>

          <div>
            <h2>
              Current Machine Allocations
            </h2>

            <p>
              Active and upcoming production
              assignments.
            </p>
          </div>
        </div>

        <div className="machine-allocation-table-wrapper">
          <table className="machine-allocation-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Machine</th>
                <th>Operator</th>
                <th>Shift</th>
                <th>Start</th>
                <th>Expected Completion</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {allocations.map(
                (allocation) => (
                  <AllocationRow
                    key={
                      allocation.id
                    }
                    allocation={
                      allocation
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODAL */}

      {showAllocationModal && (
        <div
          className="machine-allocation-modal-backdrop"
          onClick={
            handleCloseAllocation
          }
        >
          <div
            className="machine-allocation-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="machine-allocation-modal-header">
              <div>
                <p>
                  MACHINE ALLOCATION
                </p>

                <h2>
                  Allocate Production Machine
                </h2>

                <span>
                  Assign the production plan
                  to a machine, operator and
                  shift.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  handleCloseAllocation
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="machine-allocation-modal-body">
              <AllocationSection
                icon={
                  <Settings2
                    size={18}
                  />
                }
                title="Production Plan"
                description="Select the job that needs machine allocation."
              >
                <div className="machine-allocation-form-grid">
                  <AllocationField
                    label="Production Plan"
                    required
                    full
                  >
                    <select
                      value={
                        allocationForm.planId
                      }
                      onChange={(event) =>
                        handlePlanSelection(
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Select production plan
                      </option>

                      {plans.map(
                        (plan) => (
                          <option
                            key={
                              plan.id
                            }
                            value={
                              plan.id
                            }
                          >
                            {
                              plan.orderNo
                            }{" "}
                            —{" "}
                            {
                              plan.customer
                            }
                          </option>
                        )
                      )}
                    </select>
                  </AllocationField>

                  <AllocationField label="Customer">
                    <input
                      type="text"
                      value={
                        allocationForm.customer
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </AllocationField>

                  <AllocationField label="Order Number">
                    <input
                      type="text"
                      value={
                        allocationForm.orderNo
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </AllocationField>

                  <AllocationField
                    label="Product"
                    full
                  >
                    <input
                      type="text"
                      value={
                        allocationForm.product
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </AllocationField>
                </div>
              </AllocationSection>

              <AllocationSection
                icon={
                  <Factory
                    size={18}
                  />
                }
                title="Machine Assignment"
                description="Choose the machine and production shift."
              >
                <div className="machine-allocation-form-grid">
                  <AllocationField
                    label="Machine"
                    required
                  >
                    <select
                      value={
                        allocationForm.machine
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "machine",
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Select machine
                      </option>

                      {machines.map(
                        (machine) => (
                          <option
                            key={
                              machine.id
                            }
                            value={
                              machine.name
                            }
                            disabled={
                              machine.status ===
                              "Maintenance"
                            }
                          >
                            {
                              machine.name
                            }{" "}
                            —{" "}
                            {
                              machine.status
                            }
                          </option>
                        )
                      )}
                    </select>
                  </AllocationField>

                  <AllocationField
                    label="Shift"
                    required
                  >
                    <select
                      value={
                        allocationForm.shift
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "shift",
                          event.target.value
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
                  </AllocationField>
                </div>
              </AllocationSection>

              <AllocationSection
                icon={
                  <UserRound
                    size={18}
                  />
                }
                title="Operator & Timing"
                description="Assign responsibility and expected timings."
              >
                <div className="machine-allocation-form-grid">
                  <AllocationField
                    label="Operator"
                    required
                  >
                    <input
                      type="text"
                      value={
                        allocationForm.operator
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "operator",
                          event.target.value
                        )
                      }
                      placeholder="Operator name"
                    />
                  </AllocationField>

                  <AllocationField
                    label="Expected Start"
                    required
                  >
                    <input
                      type="time"
                      value={
                        allocationForm.startTime
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "startTime",
                          event.target.value
                        )
                      }
                    />
                  </AllocationField>

                  <AllocationField
                    label="Expected Completion"
                    full
                  >
                    <input
                      type="datetime-local"
                      value={
                        allocationForm.expectedCompletion
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "expectedCompletion",
                          event.target.value
                        )
                      }
                    />
                  </AllocationField>

                  <AllocationField
                    label="Allocation Notes"
                    full
                  >
                    <textarea
                      value={
                        allocationForm.notes
                      }
                      onChange={(event) =>
                        handleAllocationChange(
                          "notes",
                          event.target.value
                        )
                      }
                      placeholder="Setup instructions, machine notes, operator instructions..."
                    />
                  </AllocationField>
                </div>
              </AllocationSection>
            </div>

            <div className="machine-allocation-modal-footer">
              <button
                type="button"
                className="machine-allocation-cancel-button"
                onClick={
                  handleCloseAllocation
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="machine-allocation-save-button"
                onClick={
                  handleConfirmAllocation
                }
              >
                <CheckCircle2
                  size={16}
                />
                Confirm Allocation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AllocationSummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`machine-allocation-summary-card ${type}`}
    >
      <div className="machine-allocation-summary-icon">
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

function MachineAvailabilityCard({
  machine,
}) {
  const statusClass =
    machine.status
      .toLowerCase()
      .replaceAll(" ", "-");

  return (
    <div className="machine-availability-card">
      <div className="machine-availability-top">
        <div>
          <span>{machine.id}</span>

          <h3>{machine.name}</h3>
        </div>

        <span
          className={`machine-availability-status ${statusClass}`}
        >
          {machine.status}
        </span>
      </div>

      <p>
        {machine.product}
      </p>

      <div className="machine-availability-details">
        <MachineDetail
          label="Current Job"
          value={machine.currentJob}
        />

        <MachineDetail
          label="Operator"
          value={machine.operator}
        />

        <MachineDetail
          label="Shift"
          value={machine.shift}
        />

        <MachineDetail
          label="Capacity"
          value={machine.capacity}
        />
      </div>

      <div className="machine-availability-footer">
        <span>Next Available</span>

        <strong>
          {machine.nextAvailable}
        </strong>
      </div>
    </div>
  );
}

function WaitingPlanCard({
  plan,
  onAllocate,
}) {
  return (
    <div className="waiting-allocation-card">
      <div className="waiting-allocation-top">
        <div>
          <span>{plan.id}</span>

          <strong>
            {plan.orderNo}
          </strong>
        </div>

        <span
          className={`machine-allocation-priority ${plan.priority.toLowerCase()}`}
        >
          {plan.priority}
        </span>
      </div>

      <h4>{plan.customer}</h4>

      <p>{plan.product}</p>

      <div className="waiting-allocation-details">
        <MachineDetail
          label="Quantity"
          value={plan.quantity}
        />

        <MachineDetail
          label="Date"
          value={
            plan.productionDate
          }
        />

        <MachineDetail
          label="Shift"
          value={plan.shift}
        />

        <MachineDetail
          label="Suggested"
          value={
            plan.suggestedMachine
          }
        />
      </div>

      <button
        type="button"
        onClick={onAllocate}
      >
        <Factory size={15} />
        Allocate Machine
      </button>
    </div>
  );
}

function MachineDetail({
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

function AllocationRow({
  allocation,
}) {
  return (
    <tr>
      <td>
        <strong>
          {allocation.orderNo}
        </strong>
      </td>

      <td>
        {allocation.customer}
      </td>

      <td>
        {allocation.product}
      </td>

      <td>
        {allocation.machine}
      </td>

      <td>
        {allocation.operator}
      </td>

      <td>
        {allocation.shift}
      </td>

      <td>
        {allocation.startTime}
      </td>

      <td>
        {
          allocation.expectedCompletion
        }
      </td>

      <td>
        <span
          className={`machine-allocation-priority ${allocation.priority.toLowerCase()}`}
        >
          {allocation.priority}
        </span>
      </td>

      <td>
        <span
          className={`machine-allocation-status ${allocation.status
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {allocation.status}
        </span>
      </td>
    </tr>
  );
}

function AllocationSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="machine-allocation-section">
      <div className="machine-allocation-section-heading">
        <div>
          {icon}
        </div>

        <section>
          <h3>{title}</h3>
          <p>{description}</p>
        </section>
      </div>

      {children}
    </section>
  );
}

function AllocationField({
  label,
  required,
  full,
  children,
}) {
  return (
    <label
      className={`machine-allocation-field ${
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

export default MachineAllocationPage;