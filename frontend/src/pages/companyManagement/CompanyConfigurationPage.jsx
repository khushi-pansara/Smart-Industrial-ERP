import {
  useMemo,
  useState,
} from "react";

import {
  BadgeIndianRupee,
  Box,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  ClipboardCheck,
  Factory,
  FileText,
  Hash,
  PackageCheck,
  ReceiptIndianRupee,
  RotateCcw,
  Save,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Truck,
  Warehouse,
} from "lucide-react";

import "../../styles/companyManagement/CompanyConfigurationPage.css";

/* ========================================
   DEFAULT CONFIGURATION
   ======================================== */

const defaultConfiguration = {
  financialYearStart: "April",
  financialYearEnd: "March",
  currency: "INR",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",

  quantityUnit: "KG",
  lengthUnit: "MM",
  sheetDimensionUnit: "MM",

  gstEnabled: true,
  defaultGST: "18",
  intraStateTax: "CGST + SGST",
  interStateTax: "IGST",
  roundInvoiceTotals: true,

  salesOrderPrefix: "SO",
  quotationPrefix: "QT",
  invoicePrefix: "INV",
  purchaseOrderPrefix: "PO",
  grnPrefix: "GRN",
  productionOrderPrefix: "PROD",

  resetDocumentNumbersYearly: true,

  autoReserveStock: true,
  allowNegativeStock: false,
  lowStockAlerts: true,
  finishedGoodsAutoEntry: false,

  productionApprovalRequired: true,
  qualityCheckRequired: true,
  allowProductionWithoutAllocation: false,
  machineDowntimeTracking: true,

  purchaseApprovalRequired: true,
  purchaseRequestRequired: false,
  supplierVerificationRequired: true,

  dispatchApprovalRequired: true,
  allowPartialDispatch: true,
  deliveryProofRequired: true,

  salesApprovalThreshold: "500000",
  purchaseApprovalThreshold: "300000",

  requireReasonForCancellation: true,
  requireReasonForManualStockAdjustment: true,
  requireReasonForPriceOverride: true,

  documentFooter:
    "Thank you for your business.",
  invoiceTerms:
    "Payment terms as agreed between both parties.",
};

/* ========================================
   PAGE
   ======================================== */

function CompanyConfigurationPage() {
  const [
    configuration,
    setConfiguration,
  ] = useState(
    defaultConfiguration
  );

  const [
    savedConfiguration,
    setSavedConfiguration,
  ] = useState(
    defaultConfiguration
  );

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");

  const hasChanges =
    useMemo(
      () =>
        JSON.stringify(
          configuration
        ) !==
        JSON.stringify(
          savedConfiguration
        ),
      [
        configuration,
        savedConfiguration,
      ]
    );

  const enabledControls =
    useMemo(() => {
      const booleanValues =
        Object.values(
          configuration
        ).filter(
          (value) =>
            typeof value ===
            "boolean"
        );

      return booleanValues.filter(
        Boolean
      ).length;
    }, [configuration]);

  const totalControls =
    useMemo(
      () =>
        Object.values(
          configuration
        ).filter(
          (value) =>
            typeof value ===
            "boolean"
        ).length,
      [configuration]
    );

  const updateConfiguration = (
    field,
    value
  ) => {
    setConfiguration(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const showMessage = (
    message
  ) => {
    setToastMessage(
      message
    );

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  const saveConfiguration =
    () => {
      setSavedConfiguration({
        ...configuration,
      });

      showMessage(
        "Company configuration saved."
      );
    };

  const discardChanges =
    () => {
      setConfiguration({
        ...savedConfiguration,
      });

      showMessage(
        "Unsaved changes discarded."
      );
    };

  const resetDefaults =
    () => {
      setConfiguration({
        ...defaultConfiguration,
      });

      showMessage(
        "Default configuration restored."
      );
    };

  return (
    <div className="company-configuration-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="company-configuration-header">
        <div>
          <p className="company-configuration-eyebrow">
            Company Management
          </p>

          <h1>
            Company Configuration
          </h1>

          <p>
            Configure organization-wide
            ERP behaviour including
            financial periods, document
            numbering, tax defaults,
            inventory controls,
            production rules, purchase
            approvals, dispatch settings
            and operational safeguards.
          </p>
        </div>

        <div className="company-configuration-header-actions">
          {hasChanges && (
            <span className="company-configuration-unsaved">
              Unsaved changes
            </span>
          )}

          <button
            type="button"
            className="company-configuration-reset-button"
            onClick={
              resetDefaults
            }
          >
            <RotateCcw
              size={14}
            />

            Restore Defaults
          </button>

          <button
            type="button"
            className="company-configuration-save-button"
            disabled={
              !hasChanges
            }
            onClick={
              saveConfiguration
            }
          >
            <Save
              size={14}
            />

            Save Changes
          </button>
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="company-configuration-summary-grid">
        <SummaryCard
          icon={
            <CalendarDays
              size={20}
            />
          }
          title="Financial Year"
          value={`${configuration.financialYearStart} – ${configuration.financialYearEnd}`}
          detail="Accounting period"
          type="financial"
        />

        <SummaryCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          title="Currency"
          value={
            configuration.currency
          }
          detail="Company default"
          type="currency"
        />

        <SummaryCard
          icon={
            <ReceiptIndianRupee
              size={20}
            />
          }
          title="Default GST"
          value={
            configuration.gstEnabled
              ? `${configuration.defaultGST}%`
              : "Disabled"
          }
          detail="Tax configuration"
          type="tax"
        />

        <SummaryCard
          icon={
            <ShieldCheck
              size={20}
            />
          }
          title="Controls Enabled"
          value={`${enabledControls}/${totalControls}`}
          detail="Operational safeguards"
          type="controls"
        />
      </section>

      {/* ========================================
          GENERAL COMPANY DEFAULTS
          ======================================== */}

      <ConfigurationPanel
        icon={
          <Settings2
            size={18}
          />
        }
        title="Company Defaults"
        description="Base ERP values applied throughout the organization."
      >
        <div className="company-configuration-form-grid">
          <SelectField
            label="Financial Year Starts"
            value={
              configuration.financialYearStart
            }
            options={[
              "January",
              "April",
              "July",
              "October",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "financialYearStart",
                value
              )
            }
          />

          <SelectField
            label="Financial Year Ends"
            value={
              configuration.financialYearEnd
            }
            options={[
              "March",
              "June",
              "September",
              "December",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "financialYearEnd",
                value
              )
            }
          />

          <SelectField
            label="Base Currency"
            value={
              configuration.currency
            }
            options={[
              "INR",
              "USD",
              "EUR",
              "GBP",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "currency",
                value
              )
            }
          />

          <SelectField
            label="Timezone"
            value={
              configuration.timezone
            }
            options={[
              "Asia/Kolkata",
              "Asia/Dubai",
              "Europe/London",
              "America/New_York",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "timezone",
                value
              )
            }
          />

          <SelectField
            label="Date Format"
            value={
              configuration.dateFormat
            }
            options={[
              "DD/MM/YYYY",
              "MM/DD/YYYY",
              "YYYY-MM-DD",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "dateFormat",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          UNITS
          ======================================== */}

      <ConfigurationPanel
        icon={
          <SlidersHorizontal
            size={18}
          />
        }
        title="Measurement & Production Units"
        description="Standard measurement units used across product, inventory and production records."
      >
        <div className="company-configuration-form-grid">
          <SelectField
            label="Default Quantity Unit"
            value={
              configuration.quantityUnit
            }
            options={[
              "KG",
              "TON",
              "PCS",
              "MTR",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "quantityUnit",
                value
              )
            }
          />

          <SelectField
            label="Rod / Diameter Unit"
            value={
              configuration.lengthUnit
            }
            options={[
              "MM",
              "CM",
              "INCH",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "lengthUnit",
                value
              )
            }
          />

          <SelectField
            label="Sheet Dimension Unit"
            value={
              configuration.sheetDimensionUnit
            }
            options={[
              "MM",
              "CM",
              "MTR",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "sheetDimensionUnit",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          TAX
          ======================================== */}

      <ConfigurationPanel
        icon={
          <ReceiptIndianRupee
            size={18}
          />
        }
        title="Tax & GST Configuration"
        description="Company-level tax defaults used when creating commercial transactions."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Enable GST"
            description="Apply GST configuration to applicable sales and purchase transactions."
            checked={
              configuration.gstEnabled
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "gstEnabled",
                value
              )
            }
          />

          <ToggleRow
            title="Round Invoice Totals"
            description="Round final invoice totals according to configured accounting rules."
            checked={
              configuration.roundInvoiceTotals
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "roundInvoiceTotals",
                value
              )
            }
          />
        </div>

        <div className="company-configuration-inner-form">
          <SelectField
            label="Default GST Rate"
            value={
              configuration.defaultGST
            }
            options={[
              "0",
              "5",
              "12",
              "18",
              "28",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "defaultGST",
                value
              )
            }
          />

          <SelectField
            label="Intra-State Tax"
            value={
              configuration.intraStateTax
            }
            options={[
              "CGST + SGST",
              "Custom Tax",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "intraStateTax",
                value
              )
            }
          />

          <SelectField
            label="Inter-State Tax"
            value={
              configuration.interStateTax
            }
            options={[
              "IGST",
              "Custom Tax",
            ]}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "interStateTax",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          DOCUMENT NUMBERING
          ======================================== */}

      <ConfigurationPanel
        icon={
          <Hash
            size={18}
          />
        }
        title="Document Numbering"
        description="Configure prefixes used for ERP-generated transaction numbers."
      >
        <div className="company-configuration-numbering-grid">
          <PrefixField
            label="Sales Order"
            value={
              configuration.salesOrderPrefix
            }
            example={`${configuration.salesOrderPrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "salesOrderPrefix",
                value
              )
            }
          />

          <PrefixField
            label="Quotation"
            value={
              configuration.quotationPrefix
            }
            example={`${configuration.quotationPrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "quotationPrefix",
                value
              )
            }
          />

          <PrefixField
            label="Invoice"
            value={
              configuration.invoicePrefix
            }
            example={`${configuration.invoicePrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "invoicePrefix",
                value
              )
            }
          />

          <PrefixField
            label="Purchase Order"
            value={
              configuration.purchaseOrderPrefix
            }
            example={`${configuration.purchaseOrderPrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "purchaseOrderPrefix",
                value
              )
            }
          />

          <PrefixField
            label="GRN"
            value={
              configuration.grnPrefix
            }
            example={`${configuration.grnPrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "grnPrefix",
                value
              )
            }
          />

          <PrefixField
            label="Production Order"
            value={
              configuration.productionOrderPrefix
            }
            example={`${configuration.productionOrderPrefix}-2026-0001`}
            onChange={(
              value
            ) =>
              updateConfiguration(
                "productionOrderPrefix",
                value
              )
            }
          />
        </div>

        <div className="company-configuration-row-list bordered-top">
          <ToggleRow
            title="Reset Numbering Each Financial Year"
            description="Begin document sequences again when the next financial year starts."
            checked={
              configuration.resetDocumentNumbersYearly
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "resetDocumentNumbersYearly",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          INVENTORY
          ======================================== */}

      <ConfigurationPanel
        icon={
          <Warehouse
            size={18}
          />
        }
        title="Inventory Controls"
        description="Define company-level stock behaviour and inventory safeguards."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Automatically Reserve Stock"
            description="Reserve available finished goods stock against confirmed orders."
            checked={
              configuration.autoReserveStock
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "autoReserveStock",
                value
              )
            }
          />

          <ToggleRow
            title="Allow Negative Stock"
            description="Permit inventory quantity to fall below zero when processing transactions."
            checked={
              configuration.allowNegativeStock
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "allowNegativeStock",
                value
              )
            }
            warning
          />

          <ToggleRow
            title="Low Stock Alerts"
            description="Generate alerts when inventory drops below configured minimum stock levels."
            checked={
              configuration.lowStockAlerts
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "lowStockAlerts",
                value
              )
            }
          />

          <ToggleRow
            title="Automatic Finished Goods Entry"
            description="Automatically add completed production quantity into finished-goods stock."
            checked={
              configuration.finishedGoodsAutoEntry
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "finishedGoodsAutoEntry",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          PRODUCTION
          ======================================== */}

      <ConfigurationPanel
        icon={
          <Factory
            size={18}
          />
        }
        title="Production Controls"
        description="Standard production workflow requirements for company operations."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Production Approval Required"
            description="Require approval before production orders move into active execution."
            checked={
              configuration.productionApprovalRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "productionApprovalRequired",
                value
              )
            }
          />

          <ToggleRow
            title="Quality Check Required"
            description="Require quality verification before produced goods are released."
            checked={
              configuration.qualityCheckRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "qualityCheckRequired",
                value
              )
            }
          />

          <ToggleRow
            title="Allow Production Without Machine Allocation"
            description="Permit production entries before a specific machine is assigned."
            checked={
              configuration.allowProductionWithoutAllocation
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "allowProductionWithoutAllocation",
                value
              )
            }
            warning
          />

          <ToggleRow
            title="Track Machine Downtime"
            description="Record downtime for machine-efficiency and production analytics."
            checked={
              configuration.machineDowntimeTracking
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "machineDowntimeTracking",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          PURCHASE
          ======================================== */}

      <ConfigurationPanel
        icon={
          <ShoppingCart
            size={18}
          />
        }
        title="Purchase Controls"
        description="Configure approval and supplier safeguards for procurement."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Purchase Approval Required"
            description="Require authorization before purchase orders are finalized."
            checked={
              configuration.purchaseApprovalRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "purchaseApprovalRequired",
                value
              )
            }
          />

          <ToggleRow
            title="Purchase Request Required"
            description="Require an internal purchase request before creating a purchase order."
            checked={
              configuration.purchaseRequestRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "purchaseRequestRequired",
                value
              )
            }
          />

          <ToggleRow
            title="Supplier Verification Required"
            description="Allow purchasing only from approved or verified suppliers."
            checked={
              configuration.supplierVerificationRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "supplierVerificationRequired",
                value
              )
            }
          />
        </div>

        <div className="company-configuration-threshold-box">
          <ThresholdField
            label="Purchase Approval Threshold"
            value={
              configuration.purchaseApprovalThreshold
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "purchaseApprovalThreshold",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          SALES / DISPATCH
          ======================================== */}

      <ConfigurationPanel
        icon={
          <Truck
            size={18}
          />
        }
        title="Sales & Dispatch Controls"
        description="Define sales approval, dispatch and delivery-proof requirements."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Dispatch Approval Required"
            description="Require dispatch authorization before goods leave the company."
            checked={
              configuration.dispatchApprovalRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "dispatchApprovalRequired",
                value
              )
            }
          />

          <ToggleRow
            title="Allow Partial Dispatch"
            description="Allow part of an order to be dispatched while remaining quantity stays pending."
            checked={
              configuration.allowPartialDispatch
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "allowPartialDispatch",
                value
              )
            }
          />

          <ToggleRow
            title="Delivery Proof Required"
            description="Require proof of delivery for completed dispatches."
            checked={
              configuration.deliveryProofRequired
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "deliveryProofRequired",
                value
              )
            }
          />
        </div>

        <div className="company-configuration-threshold-box">
          <ThresholdField
            label="Sales Approval Threshold"
            value={
              configuration.salesApprovalThreshold
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "salesApprovalThreshold",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          AUDIT SAFEGUARDS
          ======================================== */}

      <ConfigurationPanel
        icon={
          <ClipboardCheck
            size={18}
          />
        }
        title="Audit & Reason Controls"
        description="Require users to explain sensitive or exceptional ERP actions."
      >
        <div className="company-configuration-row-list">
          <ToggleRow
            title="Reason Required for Cancellation"
            description="Users must provide a reason when cancelling important transactions."
            checked={
              configuration.requireReasonForCancellation
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "requireReasonForCancellation",
                value
              )
            }
          />

          <ToggleRow
            title="Reason Required for Manual Stock Adjustment"
            description="Require a justification for manual inventory changes."
            checked={
              configuration.requireReasonForManualStockAdjustment
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "requireReasonForManualStockAdjustment",
                value
              )
            }
          />

          <ToggleRow
            title="Reason Required for Price Override"
            description="Require a reason whenever authorized users override standard pricing."
            checked={
              configuration.requireReasonForPriceOverride
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "requireReasonForPriceOverride",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          DOCUMENT DEFAULTS
          ======================================== */}

      <ConfigurationPanel
        icon={
          <FileText
            size={18}
          />
        }
        title="Document Defaults"
        description="Default text used on commercial and generated ERP documents."
      >
        <div className="company-configuration-textarea-grid">
          <TextAreaField
            label="Default Invoice Terms"
            value={
              configuration.invoiceTerms
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "invoiceTerms",
                value
              )
            }
          />

          <TextAreaField
            label="Document Footer"
            value={
              configuration.documentFooter
            }
            onChange={(
              value
            ) =>
              updateConfiguration(
                "documentFooter",
                value
              )
            }
          />
        </div>
      </ConfigurationPanel>

      {/* ========================================
          CONFIGURATION HEALTH
          ======================================== */}

      <section className="company-configuration-health-panel">
        <div className="company-configuration-health-heading">
          <div>
            <ShieldCheck
              size={20}
            />
          </div>

          <div>
            <p>
              CONFIGURATION STATUS
            </p>

            <h2>
              Company Controls Are Ready
            </h2>

            <span>
              Your current configuration
              establishes company-level
              rules for major operational
              ERP workflows.
            </span>
          </div>
        </div>

        <div className="company-configuration-health-items">
          <HealthItem
            icon={
              <PackageCheck
                size={15}
              />
            }
            label="Inventory Controls"
            status={
              configuration.lowStockAlerts
                ? "Configured"
                : "Review"
            }
          />

          <HealthItem
            icon={
              <Factory
                size={15}
              />
            }
            label="Production Controls"
            status={
              configuration.qualityCheckRequired
                ? "Configured"
                : "Review"
            }
          />

          <HealthItem
            icon={
              <ReceiptIndianRupee
                size={15}
              />
            }
            label="Tax Settings"
            status={
              configuration.gstEnabled
                ? "Configured"
                : "Review"
            }
          />

          <HealthItem
            icon={
              <ShieldCheck
                size={15}
              />
            }
            label="Audit Controls"
            status={
              configuration.requireReasonForCancellation
                ? "Configured"
                : "Review"
            }
          />
        </div>
      </section>

      {/* ========================================
          BACKEND NOTICE
          ======================================== */}

      <section className="company-configuration-note">
        <CircleAlert
          size={19}
        />

        <div>
          <strong>
            Backend Enforcement Required
          </strong>

          <p>
            These controls currently
            represent frontend company
            configuration. During final
            backend integration, rules
            such as approvals, stock
            restrictions, numbering,
            taxes and mandatory quality
            checks must be validated by
            server-side business logic as
            well.
          </p>
        </div>

        <span>
          ERP Business Rules
        </span>
      </section>

      {/* ========================================
          SAVE BAR
          ======================================== */}

      {hasChanges && (
        <div className="company-configuration-save-bar">
          <div>
            <strong>
              Company configuration
              changed
            </strong>

            <span>
              Save these settings before
              leaving the page.
            </span>
          </div>

          <div>
            <button
              type="button"
              onClick={
                discardChanges
              }
            >
              Discard
            </button>

            <button
              type="button"
              className="primary"
              onClick={
                saveConfiguration
              }
            >
              <Save
                size={14}
              />

              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="company-configuration-toast">
          <div>
            <Check
              size={16}
            />
          </div>

          <span>
            {
              toastMessage
            }
          </span>
        </div>
      )}
    </div>
  );
}

/* ========================================
   PANEL
   ======================================== */

function ConfigurationPanel({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="company-configuration-panel">
      <div className="company-configuration-panel-header">
        <div className="company-configuration-panel-title">
          <div>
            {icon}
          </div>

          <div>
            <h2>
              {title}
            </h2>

            <p>
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="company-configuration-panel-body">
        {children}
      </div>
    </section>
  );
}

/* ========================================
   SUMMARY CARD
   ======================================== */

function SummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`company-configuration-summary-card ${type}`}
    >
      <div className="company-configuration-summary-icon">
        {icon}
      </div>

      <div>
        <p>
          {title}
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

/* ========================================
   TOGGLE ROW
   ======================================== */

function ToggleRow({
  title,
  description,
  checked,
  onChange,
  warning = false,
}) {
  return (
    <div className="company-configuration-toggle-row">
      <div className="company-configuration-toggle-main">
        <div
          className={`company-configuration-toggle-icon ${
            warning
              ? "warning"
              : ""
          }`}
        >
          {warning ? (
            <CircleAlert
              size={15}
            />
          ) : (
            <Check
              size={15}
            />
          )}
        </div>

        <div>
          <strong>
            {title}
          </strong>

          <p>
            {description}
          </p>
        </div>
      </div>

      <Toggle
        checked={
          checked
        }
        onChange={
          onChange
        }
      />
    </div>
  );
}

/* ========================================
   TOGGLE
   ======================================== */

function Toggle({
  checked,
  onChange,
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={
        checked
      }
      className={`company-configuration-toggle ${
        checked
          ? "active"
          : ""
      }`}
      onClick={() =>
        onChange(
          !checked
        )
      }
    >
      <span />
    </button>
  );
}

/* ========================================
   SELECT FIELD
   ======================================== */

function SelectField({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <div className="company-configuration-field">
      <label>
        {label}
      </label>

      <div className="company-configuration-select-wrapper">
        <select
          value={
            value
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
            )
          }
        >
          {options.map(
            (option) => (
              <option
                key={
                  option
                }
                value={
                  option
                }
              >
                {option}
              </option>
            )
          )}
        </select>

        <ChevronDown
          size={14}
        />
      </div>
    </div>
  );
}

/* ========================================
   PREFIX
   ======================================== */

function PrefixField({
  label,
  value,
  example,
  onChange,
}) {
  return (
    <div className="company-configuration-prefix-card">
      <div>
        <span>
          {label}
        </span>

        <input
          type="text"
          value={
            value
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
                .toUpperCase()
                .replace(
                  /\s/g,
                  ""
                )
            )
          }
          maxLength={8}
        />
      </div>

      <small>
        Example: {example}
      </small>
    </div>
  );
}

/* ========================================
   THRESHOLD FIELD
   ======================================== */

function ThresholdField({
  label,
  value,
  onChange,
}) {
  return (
    <div className="company-configuration-threshold-field">
      <div>
        <strong>
          {label}
        </strong>

        <p>
          Transactions above this amount
          can be routed for additional
          approval.
        </p>
      </div>

      <div className="company-configuration-money-input">
        <span>
          ₹
        </span>

        <input
          type="number"
          min="0"
          value={
            value
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
            )
          }
        />
      </div>
    </div>
  );
}

/* ========================================
   TEXTAREA
   ======================================== */

function TextAreaField({
  label,
  value,
  onChange,
}) {
  return (
    <div className="company-configuration-textarea-field">
      <label>
        {label}
      </label>

      <textarea
        value={
          value
        }
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
        rows={4}
      />
    </div>
  );
}

/* ========================================
   HEALTH ITEM
   ======================================== */

function HealthItem({
  icon,
  label,
  status,
}) {
  const ready =
    status ===
    "Configured";

  return (
    <div className="company-configuration-health-item">
      <div
        className={`company-configuration-health-icon ${
          ready
            ? "ready"
            : "review"
        }`}
      >
        {icon}
      </div>

      <div>
        <span>
          {label}
        </span>

        <strong
          className={
            ready
              ? "ready"
              : "review"
          }
        >
          {status}
        </strong>
      </div>
    </div>
  );
}

export default CompanyConfigurationPage;