import {
  useMemo,
  useState,
} from "react";

import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import "../../styles/reports/CustomReportsExportsPage.css";

const moduleReportMap = {
  Sales: [
    "Customer-wise Sales",
    "Product-wise Sales",
    "Monthly Revenue",
    "Outstanding Receivables",
    "Sales Returns",
    "Quotation Conversion",
  ],

  Production: [
    "Machine-wise Production",
    "Product-wise Production",
    "Planned vs Actual",
    "Machine Utilization",
    "Downtime Analysis",
    "Rejection Analysis",
  ],

  Inventory: [
    "Stock Valuation",
    "Raw Material Consumption",
    "Finished Goods Stock",
    "Low Stock Report",
    "Stock Ageing",
    "Stock Movement",
  ],

  Purchase: [
    "Supplier-wise Purchase",
    "Material-wise Purchase",
    "Purchase Price Trend",
    "Supplier Performance",
    "Outstanding Payables",
    "Purchase Returns",
  ],

  CRM: [
    "Lead Source Analysis",
    "Opportunity Pipeline",
    "Follow-up Performance",
    "Lost Opportunity Report",
    "Relationship Activity",
  ],

  Orders: [
    "Order Status Report",
    "Delayed Orders",
    "Dispatch Performance",
    "Order Completion",
    "Exception Report",
  ],
};

const groupOptions = {
  Sales: [
    "Customer",
    "Product",
    "Month",
    "Sales Order",
  ],

  Production: [
    "Machine",
    "Product",
    "Month",
    "Shift",
  ],

  Inventory: [
    "Item",
    "Category",
    "Movement",
    "Ageing",
  ],

  Purchase: [
    "Supplier",
    "Material",
    "Month",
    "Purchase Order",
  ],

  CRM: [
    "Lead Source",
    "Owner",
    "Opportunity Stage",
    "Relationship Type",
  ],

  Orders: [
    "Customer",
    "Order Status",
    "Month",
    "Priority",
  ],
};

const initialGeneratedReports = [
  {
    id: "RPT-2026-001",
    name: "August Customer-wise Sales",
    module: "Sales",
    reportType: "Customer-wise Sales",
    dateRange: "01 Aug 2026 - 20 Aug 2026",
    groupBy: "Customer",
    format: "PDF",
    generatedBy: "CPPL0104",
    generatedAt: "20 Aug 2026 • 02:40 PM",
    rows: 28,
    status: "Ready",
  },
  {
    id: "RPT-2026-002",
    name: "Machine Production Performance",
    module: "Production",
    reportType: "Machine-wise Production",
    dateRange: "01 Aug 2026 - 20 Aug 2026",
    groupBy: "Machine",
    format: "Excel",
    generatedBy: "CPPL0104",
    generatedAt: "20 Aug 2026 • 12:15 PM",
    rows: 17,
    status: "Ready",
  },
  {
    id: "RPT-2026-003",
    name: "Supplier Purchase Summary",
    module: "Purchase",
    reportType: "Supplier-wise Purchase",
    dateRange: "01 Jul 2026 - 31 Jul 2026",
    groupBy: "Supplier",
    format: "CSV",
    generatedBy: "CPPL0104",
    generatedAt: "19 Aug 2026 • 05:20 PM",
    rows: 14,
    status: "Ready",
  },
];

const initialForm = {
  reportName: "",
  module: "Sales",
  reportType:
    moduleReportMap.Sales[0],
  fromDate: "2026-08-01",
  toDate: "2026-08-20",
  groupBy:
    groupOptions.Sales[0],
  format: "PDF",
  includeSummary: true,
  includeDetails: true,
  includeCharts: true,
  includeInactive: false,
  remarks: "",
};

const previewRows = [
  {
    label: "Apex Engineering",
    metric1: "18 Orders",
    metric2: "₹12,60,000",
    metric3: "₹2,20,000 Outstanding",
  },
  {
    label: "Shree Industries",
    metric1: "15 Orders",
    metric2: "₹9,85,000",
    metric3: "₹1,10,000 Outstanding",
  },
  {
    label: "Prime Polymers",
    metric1: "12 Orders",
    metric2: "₹8,30,000",
    metric3: "₹1,80,000 Outstanding",
  },
  {
    label: "Kaveri Engineering",
    metric1: "10 Orders",
    metric2: "₹7,45,000",
    metric3: "₹1,55,000 Outstanding",
  },
];

function CustomReportsExportsPage() {
  const [
    reports,
    setReports,
  ] = useState(
    initialGeneratedReports
  );

  const [form, setForm] =
    useState(initialForm);

  const [search, setSearch] =
    useState("");

  const [
    moduleFilter,
    setModuleFilter,
  ] = useState("All");

  const [
    previewOpen,
    setPreviewOpen,
  ] = useState(false);

  const [
    selectedReport,
    setSelectedReport,
  ] = useState(null);

  const reportTypes =
    moduleReportMap[
      form.module
    ] || [];

  const groupingOptions =
    groupOptions[
      form.module
    ] || [];

  const updateForm = (
    field,
    value
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleModuleChange = (
    module
  ) => {
    setForm((current) => ({
      ...current,
      module,
      reportType:
        moduleReportMap[
          module
        ][0],
      groupBy:
        groupOptions[
          module
        ][0],
    }));
  };

  const generatedReportName =
    form.reportName.trim() ||
    `${form.reportType} Report`;

  const filteredReports =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return reports.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.name,
              item.module,
              item.reportType,
              item.groupBy,
              item.format,
              item.generatedBy,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesModule =
            moduleFilter ===
              "All" ||
            item.module ===
              moduleFilter;

          return (
            matchesSearch &&
            matchesModule
          );
        }
      );
    }, [
      reports,
      search,
      moduleFilter,
    ]);

  const handleGenerateReport =
    () => {
      if (
        !form.fromDate ||
        !form.toDate
      ) {
        alert(
          "Please select both from and to dates."
        );
        return;
      }

      if (
        new Date(
          form.fromDate
        ) >
        new Date(
          form.toDate
        )
      ) {
        alert(
          "From date cannot be after to date."
        );
        return;
      }

      const formattedFrom =
        new Date(
          form.fromDate
        ).toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        );

      const formattedTo =
        new Date(
          form.toDate
        ).toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        );

      const newReport = {
        id: `RPT-${Date.now()}`,
        name:
          generatedReportName,
        module: form.module,
        reportType:
          form.reportType,
        dateRange: `${formattedFrom} - ${formattedTo}`,
        groupBy:
          form.groupBy,
        format:
          form.format,
        generatedBy:
          "CPPL0104",
        generatedAt:
          new Date().toLocaleString(
            "en-IN",
            {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }
          ),
        rows: 24,
        status: "Ready",
      };

      setReports((current) => [
        newReport,
        ...current,
      ]);

      setSelectedReport(
        newReport
      );

      setPreviewOpen(true);
    };

  return (
    <div className="custom-reports-exports-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="custom-reports-exports-header">
        <div>
          <p className="custom-reports-exports-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Custom Reports & Exports
          </h1>

          <p>
            Create flexible business
            reports across Sales,
            Production, Inventory,
            Purchase, CRM and Orders
            using custom filters,
            grouping and export formats.
          </p>
        </div>

        <div className="custom-reports-exports-header-status">
          <FileSpreadsheet
            size={18}
          />

          <div>
            <span>
              Report Engine
            </span>

            <strong>
              Ready
            </strong>
          </div>
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="custom-reports-exports-summary-grid">
        <SummaryCard
          icon={
            <FileText
              size={20}
            />
          }
          label="Generated Reports"
          value={reports.length}
          detail="Available reports"
          type="generated"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Ready"
          value={
            reports.filter(
              (item) =>
                item.status ===
                "Ready"
            ).length
          }
          detail="Completed reports"
          type="ready"
        />

        <SummaryCard
          icon={
            <BarChart3
              size={20}
            />
          }
          label="Modules Supported"
          value={
            Object.keys(
              moduleReportMap
            ).length
          }
          detail="ERP modules"
          type="modules"
        />

        <SummaryCard
          icon={
            <Download
              size={20}
            />
          }
          label="Export Formats"
          value="3"
          detail="PDF, Excel & CSV"
          type="exports"
        />
      </section>

      {/* ========================================
          REPORT BUILDER
          ======================================== */}

      <section className="custom-reports-exports-panel">
        <div className="custom-reports-exports-panel-header">
          <div>
            <h2>
              Report Builder
            </h2>

            <p>
              Configure the report you
              want to generate.
            </p>
          </div>

          <span>
            Custom
          </span>
        </div>

        <div className="custom-report-builder">
          <div className="custom-report-builder-section">
            <div className="custom-report-builder-section-title">
              <SlidersHorizontal
                size={16}
              />

              <div>
                <strong>
                  Report Definition
                </strong>

                <span>
                  Choose module and
                  report type.
                </span>
              </div>
            </div>

            <div className="custom-report-form-grid">
              <FormField
                label="Report Name"
                full
              >
                <input
                  type="text"
                  value={
                    form.reportName
                  }
                  onChange={(event) =>
                    updateForm(
                      "reportName",
                      event.target.value
                    )
                  }
                  placeholder="Optional custom report name"
                />
              </FormField>

              <FormField label="Module *">
                <select
                  value={
                    form.module
                  }
                  onChange={(event) =>
                    handleModuleChange(
                      event.target.value
                    )
                  }
                >
                  {Object.keys(
                    moduleReportMap
                  ).map((module) => (
                    <option
                      key={module}
                      value={module}
                    >
                      {module}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Report Type *">
                <select
                  value={
                    form.reportType
                  }
                  onChange={(event) =>
                    updateForm(
                      "reportType",
                      event.target.value
                    )
                  }
                >
                  {reportTypes.map(
                    (reportType) => (
                      <option
                        key={
                          reportType
                        }
                        value={
                          reportType
                        }
                      >
                        {
                          reportType
                        }
                      </option>
                    )
                  )}
                </select>
              </FormField>

              <FormField label="From Date *">
                <input
                  type="date"
                  value={
                    form.fromDate
                  }
                  onChange={(event) =>
                    updateForm(
                      "fromDate",
                      event.target.value
                    )
                  }
                />
              </FormField>

              <FormField label="To Date *">
                <input
                  type="date"
                  value={
                    form.toDate
                  }
                  onChange={(event) =>
                    updateForm(
                      "toDate",
                      event.target.value
                    )
                  }
                />
              </FormField>

              <FormField label="Group By">
                <select
                  value={
                    form.groupBy
                  }
                  onChange={(event) =>
                    updateForm(
                      "groupBy",
                      event.target.value
                    )
                  }
                >
                  {groupingOptions.map(
                    (option) => (
                      <option
                        key={option}
                        value={option}
                      >
                        {option}
                      </option>
                    )
                  )}
                </select>
              </FormField>

              <FormField label="Export Format">
                <select
                  value={
                    form.format
                  }
                  onChange={(event) =>
                    updateForm(
                      "format",
                      event.target.value
                    )
                  }
                >
                  <option value="PDF">
                    PDF
                  </option>

                  <option value="Excel">
                    Excel
                  </option>

                  <option value="CSV">
                    CSV
                  </option>
                </select>
              </FormField>
            </div>
          </div>

          {/* ========================================
              REPORT OPTIONS
              ======================================== */}

          <div className="custom-report-builder-section">
            <div className="custom-report-builder-section-title">
              <Filter size={16} />

              <div>
                <strong>
                  Report Options
                </strong>

                <span>
                  Choose what should be
                  included.
                </span>
              </div>
            </div>

            <div className="custom-report-option-grid">
              <ReportOption
                label="Include Summary"
                detail="Include top-level KPI summary."
                checked={
                  form.includeSummary
                }
                onChange={() =>
                  updateForm(
                    "includeSummary",
                    !form.includeSummary
                  )
                }
              />

              <ReportOption
                label="Include Detailed Rows"
                detail="Include transaction or grouped detail."
                checked={
                  form.includeDetails
                }
                onChange={() =>
                  updateForm(
                    "includeDetails",
                    !form.includeDetails
                  )
                }
              />

              <ReportOption
                label="Include Charts"
                detail="Add visual analytics where applicable."
                checked={
                  form.includeCharts
                }
                onChange={() =>
                  updateForm(
                    "includeCharts",
                    !form.includeCharts
                  )
                }
              />

              <ReportOption
                label="Include Inactive Records"
                detail="Include inactive or closed master records."
                checked={
                  form.includeInactive
                }
                onChange={() =>
                  updateForm(
                    "includeInactive",
                    !form.includeInactive
                  )
                }
              />
            </div>

            <FormField
              label="Internal Remarks"
              full
            >
              <textarea
                value={
                  form.remarks
                }
                onChange={(event) =>
                  updateForm(
                    "remarks",
                    event.target.value
                  )
                }
                placeholder="Optional remarks for this report..."
              />
            </FormField>
          </div>

          {/* ========================================
              CURRENT CONFIGURATION
              ======================================== */}

          <div className="custom-report-current-config">
            <div>
              <span>
                Module
              </span>

              <strong>
                {form.module}
              </strong>
            </div>

            <div>
              <span>
                Report
              </span>

              <strong>
                {
                  form.reportType
                }
              </strong>
            </div>

            <div>
              <span>
                Group By
              </span>

              <strong>
                {form.groupBy}
              </strong>
            </div>

            <div>
              <span>
                Format
              </span>

              <strong>
                {form.format}
              </strong>
            </div>
          </div>

          <div className="custom-report-builder-actions">
            <button
              type="button"
              className="custom-report-preview-button"
              onClick={() => {
                setSelectedReport(
                  null
                );

                setPreviewOpen(
                  true
                );
              }}
            >
              <Eye size={15} />
              Preview Report
            </button>

            <button
              type="button"
              className="custom-report-generate-button"
              onClick={
                handleGenerateReport
              }
            >
              <Plus size={15} />
              Generate Report
            </button>
          </div>
        </div>
      </section>

      {/* ========================================
          GENERATED REPORTS
          ======================================== */}

      <section className="custom-reports-exports-panel">
        <div className="custom-reports-exports-panel-header">
          <div>
            <h2>
              Generated Reports
            </h2>

            <p>
              Previously generated
              reports and export history.
            </p>
          </div>

          <span>
            {filteredReports.length}{" "}
            Reports
          </span>
        </div>

        <div className="custom-reports-exports-toolbar">
          <div className="custom-reports-exports-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search report, module, format or generated by..."
            />
          </div>

          <select
            value={moduleFilter}
            onChange={(event) =>
              setModuleFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Modules
            </option>

            {Object.keys(
              moduleReportMap
            ).map((module) => (
              <option
                key={module}
                value={module}
              >
                {module}
              </option>
            ))}
          </select>
        </div>

        <div className="custom-reports-exports-table-wrapper">
          <table className="custom-reports-exports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Name</th>
                <th>Module</th>
                <th>Report Type</th>
                <th>Date Range</th>
                <th>Group By</th>
                <th>Format</th>
                <th>Rows</th>
                <th>Generated By</th>
                <th>Generated At</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {item.name}
                    </td>

                    <td>
                      <ModuleBadge
                        value={
                          item.module
                        }
                      />
                    </td>

                    <td>
                      {
                        item.reportType
                      }
                    </td>

                    <td>
                      {
                        item.dateRange
                      }
                    </td>

                    <td>
                      {item.groupBy}
                    </td>

                    <td>
                      <FormatBadge
                        value={
                          item.format
                        }
                      />
                    </td>

                    <td>
                      {item.rows}
                    </td>

                    <td>
                      {
                        item.generatedBy
                      }
                    </td>

                    <td>
                      {
                        item.generatedAt
                      }
                    </td>

                    <td>
                      <ReportStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <div className="custom-report-table-actions">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedReport(
                              item
                            );

                            setPreviewOpen(
                              true
                            );
                          }}
                        >
                          <Eye size={14} />
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            alert(
                              `Export ${item.name} as ${item.format}. Backend export will be connected later.`
                            )
                          }
                        >
                          <Download
                            size={14}
                          />
                          Export
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          REPORT PREVIEW MODAL
          ======================================== */}

      {previewOpen && (
        <div
          className="custom-reports-exports-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setPreviewOpen(
                false
              );
            }
          }}
        >
          <div className="custom-reports-exports-modal">
            <div className="custom-reports-exports-modal-header">
              <div>
                <p>
                  REPORT PREVIEW
                </p>

                <h2>
                  {selectedReport
                    ? selectedReport.name
                    : generatedReportName}
                </h2>

                <span>
                  {selectedReport
                    ? selectedReport.reportType
                    : form.reportType}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPreviewOpen(
                    false
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="custom-reports-exports-modal-body">
              <div className="custom-report-preview-summary">
                <PreviewSummary
                  label="Module"
                  value={
                    selectedReport
                      ? selectedReport.module
                      : form.module
                  }
                />

                <PreviewSummary
                  label="Report Type"
                  value={
                    selectedReport
                      ? selectedReport.reportType
                      : form.reportType
                  }
                />

                <PreviewSummary
                  label="Group By"
                  value={
                    selectedReport
                      ? selectedReport.groupBy
                      : form.groupBy
                  }
                />

                <PreviewSummary
                  label="Format"
                  value={
                    selectedReport
                      ? selectedReport.format
                      : form.format
                  }
                />
              </div>

              <div className="custom-report-preview-document">
                <div className="custom-report-preview-document-header">
                  <div>
                    <p>
                      INDUSTRIAL ERP
                    </p>

                    <h3>
                      {selectedReport
                        ? selectedReport.name
                        : generatedReportName}
                    </h3>

                    <span>
                      Generated business
                      report preview
                    </span>
                  </div>

                  <FileText
                    size={32}
                  />
                </div>

                <div className="custom-report-preview-meta">
                  <div>
                    <span>
                      Module
                    </span>

                    <strong>
                      {selectedReport
                        ? selectedReport.module
                        : form.module}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Report
                    </span>

                    <strong>
                      {selectedReport
                        ? selectedReport.reportType
                        : form.reportType}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Date Range
                    </span>

                    <strong>
                      {selectedReport
                        ? selectedReport.dateRange
                        : `${form.fromDate} - ${form.toDate}`}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Group By
                    </span>

                    <strong>
                      {selectedReport
                        ? selectedReport.groupBy
                        : form.groupBy}
                    </strong>
                  </div>
                </div>

                <div className="custom-report-preview-kpis">
                  <div>
                    <span>
                      Total Records
                    </span>

                    <strong>
                      {selectedReport
                        ? selectedReport.rows
                        : 28}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Total Value
                    </span>

                    <strong>
                      ₹38,20,000
                    </strong>
                  </div>

                  <div>
                    <span>
                      Average Value
                    </span>

                    <strong>
                      ₹1,36,429
                    </strong>
                  </div>

                  <div>
                    <span>
                      Reporting Status
                    </span>

                    <strong>
                      Complete
                    </strong>
                  </div>
                </div>

                <div className="custom-report-preview-table">
                  <div className="custom-report-preview-table-head">
                    <span>
                      Group
                    </span>

                    <span>
                      Records
                    </span>

                    <span>
                      Value
                    </span>

                    <span>
                      Additional Metric
                    </span>
                  </div>

                  {previewRows.map(
                    (row) => (
                      <div
                        key={
                          row.label
                        }
                        className="custom-report-preview-table-row"
                      >
                        <strong>
                          {
                            row.label
                          }
                        </strong>

                        <span>
                          {
                            row.metric1
                          }
                        </span>

                        <span>
                          {
                            row.metric2
                          }
                        </span>

                        <span>
                          {
                            row.metric3
                          }
                        </span>
                      </div>
                    )
                  )}
                </div>

                <div className="custom-report-preview-note">
                  <BarChart3
                    size={18}
                  />

                  <div>
                    <strong>
                      Preview Data
                    </strong>

                    <p>
                      The current frontend
                      uses demonstration
                      data. Once backend
                      integration begins,
                      the report engine
                      should query the
                      selected ERP module,
                      filters and date
                      range dynamically
                      and generate the
                      final PDF, Excel or
                      CSV file.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="custom-reports-exports-modal-footer">
              <button
                type="button"
                className="custom-report-modal-close"
                onClick={() =>
                  setPreviewOpen(
                    false
                  )
                }
              >
                Close
              </button>

              <button
                type="button"
                className="custom-report-modal-export"
                onClick={() =>
                  alert(
                    "Real report export will be connected to the backend report service later."
                  )
                }
              >
                <Download
                  size={15}
                />

                Export{" "}
                {selectedReport
                  ? selectedReport.format
                  : form.format}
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
      className={`custom-reports-exports-summary-card ${type}`}
    >
      <div className="custom-reports-exports-summary-icon">
        {icon}
      </div>

      <div>
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <span>
          {detail}
        </span>
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
  full = false,
}) {
  return (
    <label
      className={`custom-report-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>
        {label}
      </span>

      {children}
    </label>
  );
}

function ReportOption({
  label,
  detail,
  checked,
  onChange,
}) {
  return (
    <button
      type="button"
      className={`custom-report-option ${
        checked
          ? "selected"
          : ""
      }`}
      onClick={onChange}
    >
      <div className="custom-report-option-check">
        {checked && (
          <CheckCircle2
            size={16}
          />
        )}
      </div>

      <div>
        <strong>
          {label}
        </strong>

        <span>
          {detail}
        </span>
      </div>
    </button>
  );
}

function ModuleBadge({
  value,
}) {
  return (
    <span
      className={`custom-report-module-badge ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function FormatBadge({
  value,
}) {
  return (
    <span
      className={`custom-report-format-badge ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function ReportStatus({
  value,
}) {
  return (
    <span
      className={`custom-report-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function PreviewSummary({
  label,
  value,
}) {
  return (
    <div className="custom-report-preview-summary-card">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default CustomReportsExportsPage;