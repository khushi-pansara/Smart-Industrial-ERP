import {
  useMemo,
  useState,
} from "react";

import {
  Archive,
  Box,
  Building2,
  Check,
  Cloud,
  Database,
  FileText,
  HardDrive,
  KeyRound,
  Link2,
  LockKeyhole,
  Network,
  Package,
  RefreshCcw,
  Save,
  Server,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

import "../../styles/settings/SystemDataSettingsPage.css";

const defaultSettings = {
  fiscalYearStart: "April",
  defaultUnit: "KG",
  defaultLengthUnit: "mm",
  decimalPrecision: "2",

  orderPrefix: "SO",
  purchasePrefix: "PO",
  productionPrefix: "PR",
  invoicePrefix: "INV",
  quotationPrefix: "QT",
  grnPrefix: "GRN",

  autoNumberOrders: true,
  autoNumberInvoices: true,
  autoNumberPurchase: true,
  autoNumberProduction: true,

  lowStockThreshold: "10",
  productionWarningThreshold: "80",
  receivableReminderDays: "7",

  allowNegativeStock: false,
  requireGRNApproval: true,
  requireQualityBeforeDispatch: true,
  requireProductionCompletionBeforeDispatch: true,

  autoBackup: true,
  backupFrequency: "Daily",
  retainBackups: "30 Days",
  dataRetention: "7 Years",

  auditLogging: true,
  APIAccess: false,
  webhookAccess: false,

  cloudSync: false,
  integrationEnvironment: "Production",
};

const prefixFields = [
  {
    key: "orderPrefix",
    label: "Sales Order Prefix",
    example: "SO-0001",
  },
  {
    key: "purchasePrefix",
    label: "Purchase Order Prefix",
    example: "PO-0001",
  },
  {
    key: "productionPrefix",
    label: "Production Prefix",
    example: "PR-0001",
  },
  {
    key: "invoicePrefix",
    label: "Invoice Prefix",
    example: "INV-0001",
  },
  {
    key: "quotationPrefix",
    label: "Quotation Prefix",
    example: "QT-0001",
  },
  {
    key: "grnPrefix",
    label: "GRN Prefix",
    example: "GRN-0001",
  },
];

function SystemDataSettingsPage() {
  const [
    settings,
    setSettings,
  ] = useState(defaultSettings);

  const [
    savedSettings,
    setSavedSettings,
  ] = useState(defaultSettings);

  const [
    showResetModal,
    setShowResetModal,
  ] = useState(false);

  const [
    showBackupModal,
    setShowBackupModal,
  ] = useState(false);

  const [
    showPurgeModal,
    setShowPurgeModal,
  ] = useState(false);

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const hasChanges =
    useMemo(
      () =>
        JSON.stringify(
          settings
        ) !==
        JSON.stringify(
          savedSettings
        ),
      [settings, savedSettings]
    );

  const updateSetting = (
    key,
    value
  ) => {
    setSettings(
      (current) => ({
        ...current,
        [key]: value,
      })
    );
  };

  const saveSettings = () => {
    setSavedSettings({
      ...settings,
    });

    setShowToast(true);

    window.setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  const discardChanges = () => {
    setSettings({
      ...savedSettings,
    });
  };

  const resetSettings = () => {
    setSettings({
      ...defaultSettings,
    });

    setSavedSettings({
      ...defaultSettings,
    });

    setShowResetModal(false);
    setShowToast(true);

    window.setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  return (
    <div className="system-data-settings-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="system-data-settings-header">
        <div>
          <p className="system-data-settings-eyebrow">
            Settings
          </p>

          <h1>
            System & Data
          </h1>

          <p>
            Configure ERP-wide numbering,
            operational defaults,
            system safeguards, backup,
            retention and integration
            behaviour.
          </p>
        </div>

        <div className="system-data-settings-header-actions">
          {hasChanges && (
            <span className="system-data-settings-unsaved">
              Unsaved Changes
            </span>
          )}

          <button
            type="button"
            className="system-data-settings-secondary-button"
            onClick={() =>
              setShowResetModal(true)
            }
          >
            <RefreshCcw size={14} />
            Reset
          </button>

          <button
            type="button"
            className="system-data-settings-primary-button"
            disabled={!hasChanges}
            onClick={saveSettings}
          >
            <Save size={14} />
            Save Changes
          </button>
        </div>
      </section>

      {/* ========================================
          WARNING
          ======================================== */}

      <section className="system-data-settings-info-card">
        <div className="system-data-settings-info-icon">
          <ShieldCheck size={19} />
        </div>

        <div>
          <strong>
            System-Level Configuration
          </strong>

          <p>
            These controls affect how the
            ERP behaves across modules.
            Access should eventually be
            restricted to authorized
            administrators only.
          </p>
        </div>

        <span>
          Admin Level
        </span>
      </section>

      {/* ========================================
          BUSINESS DEFAULTS
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <SlidersHorizontal
              size={18}
            />
          }
          title="Business Defaults"
          description="Set common ERP-wide operational formats and default units."
        />

        <div className="system-data-settings-field-grid">
          <SelectField
            label="Fiscal Year Start"
            value={
              settings.fiscalYearStart
            }
            options={[
              "January",
              "April",
              "July",
              "October",
            ]}
            onChange={(value) =>
              updateSetting(
                "fiscalYearStart",
                value
              )
            }
          />

          <SelectField
            label="Default Weight Unit"
            value={
              settings.defaultUnit
            }
            options={[
              "KG",
              "Gram",
              "Ton",
            ]}
            onChange={(value) =>
              updateSetting(
                "defaultUnit",
                value
              )
            }
          />

          <SelectField
            label="Default Dimension Unit"
            value={
              settings.defaultLengthUnit
            }
            options={[
              "mm",
              "cm",
              "meter",
              "inch",
            ]}
            onChange={(value) =>
              updateSetting(
                "defaultLengthUnit",
                value
              )
            }
          />

          <SelectField
            label="Decimal Precision"
            value={
              settings.decimalPrecision
            }
            options={[
              "0",
              "1",
              "2",
              "3",
              "4",
            ]}
            onChange={(value) =>
              updateSetting(
                "decimalPrecision",
                value
              )
            }
          />
        </div>
      </section>

      {/* ========================================
          DOCUMENT NUMBERING
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <FileText size={18} />
          }
          title="Document Numbering"
          description="Configure document prefixes used throughout the ERP."
          badge="System Wide"
        />

        <div className="system-data-settings-prefix-grid">
          {prefixFields.map(
            (field) => (
              <PrefixField
                key={field.key}
                label={
                  field.label
                }
                example={
                  field.example
                }
                value={
                  settings[
                    field.key
                  ]
                }
                onChange={(
                  value
                ) =>
                  updateSetting(
                    field.key,
                    value
                  )
                }
              />
            )
          )}
        </div>

        <div className="system-data-settings-toggle-grid">
          <ToggleCard
            icon={
              <FileText
                size={17}
              />
            }
            title="Auto Number Sales Orders"
            description="Generate sequential sales-order numbers automatically."
            checked={
              settings.autoNumberOrders
            }
            onChange={(value) =>
              updateSetting(
                "autoNumberOrders",
                value
              )
            }
          />

          <ToggleCard
            icon={
              <FileText
                size={17}
              />
            }
            title="Auto Number Invoices"
            description="Generate invoice numbers automatically."
            checked={
              settings.autoNumberInvoices
            }
            onChange={(value) =>
              updateSetting(
                "autoNumberInvoices",
                value
              )
            }
          />

          <ToggleCard
            icon={
              <Package
                size={17}
              />
            }
            title="Auto Number Purchase Orders"
            description="Create sequential purchase-order numbers automatically."
            checked={
              settings.autoNumberPurchase
            }
            onChange={(value) =>
              updateSetting(
                "autoNumberPurchase",
                value
              )
            }
          />

          <ToggleCard
            icon={
              <Settings2
                size={17}
              />
            }
            title="Auto Number Production Orders"
            description="Generate production references automatically."
            checked={
              settings.autoNumberProduction
            }
            onChange={(value) =>
              updateSetting(
                "autoNumberProduction",
                value
              )
            }
          />
        </div>
      </section>

      {/* ========================================
          OPERATIONAL RULES
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <Settings2
              size={18}
            />
          }
          title="Operational Controls"
          description="Configure global workflow safeguards and operational thresholds."
        />

        <div className="system-data-settings-field-grid">
          <InputField
            label="Low Stock Warning (%)"
            value={
              settings.lowStockThreshold
            }
            suffix="%"
            onChange={(value) =>
              updateSetting(
                "lowStockThreshold",
                value
              )
            }
          />

          <InputField
            label="Production Warning (%)"
            value={
              settings.productionWarningThreshold
            }
            suffix="%"
            onChange={(value) =>
              updateSetting(
                "productionWarningThreshold",
                value
              )
            }
          />

          <InputField
            label="Receivable Reminder"
            value={
              settings.receivableReminderDays
            }
            suffix="days"
            onChange={(value) =>
              updateSetting(
                "receivableReminderDays",
                value
              )
            }
          />
        </div>

        <div className="system-data-settings-row-list">
          <SystemRow
            icon={
              <Box size={17} />
            }
            title="Allow Negative Stock"
            description="Permit stock quantities to go below zero. Recommended to keep disabled."
          >
            <Toggle
              checked={
                settings.allowNegativeStock
              }
              onChange={(value) =>
                updateSetting(
                  "allowNegativeStock",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <Package
                size={17}
              />
            }
            title="Require GRN Approval"
            description="Require approval before purchase receipts become final inventory."
          >
            <Toggle
              checked={
                settings.requireGRNApproval
              }
              onChange={(value) =>
                updateSetting(
                  "requireGRNApproval",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <ShieldCheck
                size={17}
              />
            }
            title="Quality Check Before Dispatch"
            description="Prevent dispatch until required quality checks are completed."
          >
            <Toggle
              checked={
                settings.requireQualityBeforeDispatch
              }
              onChange={(value) =>
                updateSetting(
                  "requireQualityBeforeDispatch",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <Check size={17} />
            }
            title="Production Completion Before Dispatch"
            description="Block dispatch when linked production orders are incomplete."
          >
            <Toggle
              checked={
                settings.requireProductionCompletionBeforeDispatch
              }
              onChange={(value) =>
                updateSetting(
                  "requireProductionCompletionBeforeDispatch",
                  value
                )
              }
            />
          </SystemRow>
        </div>
      </section>

      {/* ========================================
          BACKUP AND RETENTION
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <Database
              size={18}
            />
          }
          title="Backup & Data Retention"
          description="Configure backup preferences and long-term data retention."
        />

        <div className="system-data-settings-row-list">
          <SystemRow
            icon={
              <Cloud size={17} />
            }
            title="Automatic Backup"
            description="Enable scheduled backup of ERP configuration and application data."
          >
            <Toggle
              checked={
                settings.autoBackup
              }
              onChange={(value) =>
                updateSetting(
                  "autoBackup",
                  value
                )
              }
            />
          </SystemRow>
        </div>

        {settings.autoBackup && (
          <div className="system-data-settings-field-grid separated">
            <SelectField
              label="Backup Frequency"
              value={
                settings.backupFrequency
              }
              options={[
                "Daily",
                "Weekly",
                "Monthly",
              ]}
              onChange={(value) =>
                updateSetting(
                  "backupFrequency",
                  value
                )
              }
            />

            <SelectField
              label="Retain Backups"
              value={
                settings.retainBackups
              }
              options={[
                "7 Days",
                "30 Days",
                "90 Days",
                "1 Year",
              ]}
              onChange={(value) =>
                updateSetting(
                  "retainBackups",
                  value
                )
              }
            />

            <SelectField
              label="Business Data Retention"
              value={
                settings.dataRetention
              }
              options={[
                "1 Year",
                "3 Years",
                "5 Years",
                "7 Years",
                "10 Years",
              ]}
              onChange={(value) =>
                updateSetting(
                  "dataRetention",
                  value
                )
              }
            />
          </div>
        )}

        <div className="system-data-settings-data-actions">
          <button
            type="button"
            onClick={() =>
              setShowBackupModal(
                true
              )
            }
          >
            <UploadCloud
              size={15}
            />
            Create Backup Now
          </button>

          <button
            type="button"
          >
            <Archive size={15} />
            View Backup History
          </button>

          <button
            type="button"
            className="danger"
            onClick={() =>
              setShowPurgeModal(
                true
              )
            }
          >
            <Trash2 size={15} />
            Data Cleanup
          </button>
        </div>
      </section>

      {/* ========================================
          SECURITY & AUDIT
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <LockKeyhole
              size={18}
            />
          }
          title="Audit & System Security"
          description="Control application-wide audit and technical access."
        />

        <div className="system-data-settings-row-list">
          <SystemRow
            icon={
              <ShieldCheck
                size={17}
              />
            }
            title="Audit Logging"
            description="Record important user and system actions for accountability."
          >
            <Toggle
              checked={
                settings.auditLogging
              }
              onChange={(value) =>
                updateSetting(
                  "auditLogging",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <KeyRound
                size={17}
              />
            }
            title="External API Access"
            description="Allow approved external systems to access ERP APIs."
          >
            <Toggle
              checked={
                settings.APIAccess
              }
              onChange={(value) =>
                updateSetting(
                  "APIAccess",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <Link2 size={17} />
            }
            title="Webhook Access"
            description="Allow configured integrations to receive ERP event notifications."
          >
            <Toggle
              checked={
                settings.webhookAccess
              }
              onChange={(value) =>
                updateSetting(
                  "webhookAccess",
                  value
                )
              }
            />
          </SystemRow>
        </div>
      </section>

      {/* ========================================
          INTEGRATIONS
          ======================================== */}

      <section className="system-data-settings-panel">
        <PanelHeader
          icon={
            <Network size={18} />
          }
          title="Integrations"
          description="Prepare the ERP for approved external systems and future services."
        />

        <div className="system-data-settings-integration-grid">
          <IntegrationCard
            icon={
              <Server size={18} />
            }
            title="ERP API"
            description="Backend API connection for integrations and future services."
            status={
              settings.APIAccess
                ? "Enabled"
                : "Disabled"
            }
          />

          <IntegrationCard
            icon={
              <Cloud size={18} />
            }
            title="Cloud Sync"
            description="Optional synchronization with approved cloud infrastructure."
            status={
              settings.cloudSync
                ? "Enabled"
                : "Disabled"
            }
          />

          <IntegrationCard
            icon={
              <Link2 size={18} />
            }
            title="Webhooks"
            description="Push selected ERP events to external applications."
            status={
              settings.webhookAccess
                ? "Enabled"
                : "Disabled"
            }
          />
        </div>

        <div className="system-data-settings-row-list">
          <SystemRow
            icon={
              <Cloud size={17} />
            }
            title="Cloud Synchronization"
            description="Enable integration with configured cloud infrastructure."
          >
            <Toggle
              checked={
                settings.cloudSync
              }
              onChange={(value) =>
                updateSetting(
                  "cloudSync",
                  value
                )
              }
            />
          </SystemRow>

          <SystemRow
            icon={
              <Server size={17} />
            }
            title="Integration Environment"
            description="Choose the environment used for connected services."
          >
            <select
              className="system-data-settings-select"
              value={
                settings.integrationEnvironment
              }
              onChange={(event) =>
                updateSetting(
                  "integrationEnvironment",
                  event.target.value
                )
              }
            >
              <option>
                Production
              </option>

              <option>
                Staging
              </option>

              <option>
                Development
              </option>
            </select>
          </SystemRow>
        </div>
      </section>

      {/* ========================================
          SYSTEM STATUS
          ======================================== */}

      <section className="system-data-settings-status-grid">
        <StatusCard
          icon={
            <Database
              size={18}
            />
          }
          title="Database"
          value="Connected"
          type="good"
        />

        <StatusCard
          icon={
            <HardDrive
              size={18}
            />
          }
          title="Storage"
          value="Healthy"
          type="good"
        />

        <StatusCard
          icon={
            <Cloud size={18} />
          }
          title="Backup"
          value={
            settings.autoBackup
              ? "Scheduled"
              : "Manual"
          }
          type={
            settings.autoBackup
              ? "good"
              : "warning"
          }
        />

        <StatusCard
          icon={
            <ShieldCheck
              size={18}
            />
          }
          title="Audit Logging"
          value={
            settings.auditLogging
              ? "Enabled"
              : "Disabled"
          }
          type={
            settings.auditLogging
              ? "good"
              : "warning"
          }
        />
      </section>

      {/* ========================================
          SAVE BAR
          ======================================== */}

      {hasChanges && (
        <div className="system-data-settings-save-bar">
          <div>
            <strong>
              System settings changed
            </strong>

            <span>
              Save changes before
              leaving this page.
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
                saveSettings
              }
            >
              <Save size={14} />
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="system-data-settings-toast">
          <div>
            <Check size={16} />
          </div>

          <span>
            System settings saved.
          </span>
        </div>
      )}

      {/* ========================================
          RESET MODAL
          ======================================== */}

      {showResetModal && (
        <Modal
          eyebrow="RESET CONFIGURATION"
          title="Restore System Defaults?"
          onClose={() =>
            setShowResetModal(false)
          }
          icon={
            <RefreshCcw
              size={21}
            />
          }
          message="System-wide configuration will return to its default frontend values."
          confirmLabel="Reset Settings"
          onConfirm={
            resetSettings
          }
          danger
        />
      )}

      {/* ========================================
          BACKUP MODAL
          ======================================== */}

      {showBackupModal && (
        <Modal
          eyebrow="SYSTEM BACKUP"
          title="Create Backup?"
          onClose={() =>
            setShowBackupModal(false)
          }
          icon={
            <Database
              size={21}
            />
          }
          message="This frontend action represents a manual ERP backup. The real backup operation will later be handled securely by the backend and infrastructure."
          confirmLabel="Create Backup"
          onConfirm={() => {
            setShowBackupModal(false);
            setShowToast(true);

            window.setTimeout(
              () => {
                setShowToast(false);
              },
              2200
            );
          }}
        />
      )}

      {/* ========================================
          CLEANUP MODAL
          ======================================== */}

      {showPurgeModal && (
        <Modal
          eyebrow="DATA CLEANUP"
          title="Review Data Cleanup?"
          onClose={() =>
            setShowPurgeModal(false)
          }
          icon={
            <Trash2 size={21} />
          }
          message="Permanent deletion must never happen directly from the frontend. Final implementation should require authorization, retention checks and backend validation."
          confirmLabel="Close"
          onConfirm={() =>
            setShowPurgeModal(false)
          }
          danger
        />
      )}
    </div>
  );
}

function PanelHeader({
  icon,
  title,
  description,
  badge,
}) {
  return (
    <div className="system-data-settings-panel-header">
      <div className="system-data-settings-panel-heading">
        <div className="system-data-settings-panel-icon">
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

      {badge && (
        <span>
          {badge}
        </span>
      )}
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <div className="system-data-settings-field">
      <label>
        {label}
      </label>

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      >
        {options.map(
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
    </div>
  );
}

function InputField({
  label,
  value,
  suffix,
  onChange,
}) {
  return (
    <div className="system-data-settings-field">
      <label>
        {label}
      </label>

      <div className="system-data-settings-input-with-suffix">
        <input
          type="number"
          value={value}
          min="0"
          onChange={(event) =>
            onChange(
              event.target.value
            )
          }
        />

        <span>
          {suffix}
        </span>
      </div>
    </div>
  );
}

function PrefixField({
  label,
  example,
  value,
  onChange,
}) {
  return (
    <div className="system-data-settings-prefix-card">
      <div>
        <strong>
          {label}
        </strong>

        <span>
          Example: {example}
        </span>
      </div>

      <input
        type="text"
        value={value}
        maxLength={10}
        onChange={(event) =>
          onChange(
            event.target.value
              .toUpperCase()
          )
        }
      />
    </div>
  );
}

function SystemRow({
  icon,
  title,
  description,
  children,
}) {
  return (
    <div className="system-data-settings-row">
      <div className="system-data-settings-row-main">
        <div className="system-data-settings-row-icon">
          {icon}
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

      <div className="system-data-settings-row-control">
        {children}
      </div>
    </div>
  );
}

function ToggleCard({
  icon,
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="system-data-settings-toggle-card">
      <div className="system-data-settings-toggle-card-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>
      </div>

      <Toggle
        checked={checked}
        onChange={onChange}
      />
    </div>
  );
}

function Toggle({
  checked,
  onChange,
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`system-data-settings-toggle ${
        checked
          ? "active"
          : ""
      }`}
      onClick={() =>
        onChange(!checked)
      }
    >
      <span />
    </button>
  );
}

function IntegrationCard({
  icon,
  title,
  description,
  status,
}) {
  return (
    <div className="system-data-settings-integration-card">
      <div className="system-data-settings-integration-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>
      </div>

      <span
        className={
          status === "Enabled"
            ? "enabled"
            : "disabled"
        }
      >
        {status}
      </span>
    </div>
  );
}

function StatusCard({
  icon,
  title,
  value,
  type,
}) {
  return (
    <div
      className={`system-data-settings-status-card ${type}`}
    >
      <div className="system-data-settings-status-icon">
        {icon}
      </div>

      <div>
        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>
      </div>
    </div>
  );
}

function Modal({
  eyebrow,
  title,
  onClose,
  icon,
  message,
  confirmLabel,
  onConfirm,
  danger = false,
}) {
  return (
    <div
      className="system-data-settings-modal-backdrop"
      onClick={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="system-data-settings-modal">
        <div className="system-data-settings-modal-header">
          <div>
            <p>
              {eyebrow}
            </p>

            <h2>
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="system-data-settings-modal-body">
          <div
            className={`system-data-settings-modal-message ${
              danger
                ? "danger"
                : ""
            }`}
          >
            {icon}

            <div>
              <strong>
                {title}
              </strong>

              <p>
                {message}
              </p>
            </div>
          </div>
        </div>

        <div className="system-data-settings-modal-footer">
          <button
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className={
              danger
                ? "danger"
                : "primary"
            }
            onClick={
              onConfirm
            }
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SystemDataSettingsPage;