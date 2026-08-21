import {
  useMemo,
  useState,
} from "react";

import {
  Accessibility,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Eye,
  FileText,
  Globe2,
  Home,
  Info,
  Languages,
  LayoutDashboard,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Search,
  Settings,
  Sun,
  TableProperties,
  X,
} from "lucide-react";

import "../../styles/settings/GeneralSettingsPage.css";

/* ========================================
   OPTIONS
   ======================================== */

const landingPageOptions = [
  {
    value: "/home",
    label: "Home Dashboard",
    description:
      "Open the main ERP dashboard after login.",
  },
  {
    value: "/home/orders/overview",
    label: "Order Overview",
    description:
      "Open order monitoring immediately after login.",
  },
  {
    value: "/home/production/overview",
    label: "Production Overview",
    description:
      "Start directly from production monitoring.",
  },
  {
    value: "/home/inventory/overview",
    label: "Inventory Overview",
    description:
      "Open inventory status immediately.",
  },
  {
    value: "/home/reports/overview",
    label: "Analytics Overview",
    description:
      "Start from management analytics and reports.",
  },
];

const languageOptions = [
  "English",
  "Hindi",
  "Gujarati",
];

const dateFormats = [
  {
    value: "DD/MM/YYYY",
    example: "21/08/2026",
  },
  {
    value: "MM/DD/YYYY",
    example: "08/21/2026",
  },
  {
    value: "YYYY-MM-DD",
    example: "2026-08-21",
  },
  {
    value: "DD MMM YYYY",
    example: "21 Aug 2026",
  },
];

const timeFormats = [
  {
    value: "12-hour",
    example: "02:30 PM",
  },
  {
    value: "24-hour",
    example: "14:30",
  },
];

const densityOptions = [
  {
    value: "Comfortable",
    description:
      "More spacing for easier reading.",
  },
  {
    value: "Balanced",
    description:
      "Recommended spacing for daily ERP use.",
  },
  {
    value: "Compact",
    description:
      "Show more records on screen.",
  },
];

const pageSizeOptions = [
  10,
  20,
  25,
  50,
  100,
];

const currencyOptions = [
  {
    value: "INR",
    label: "Indian Rupee",
    symbol: "₹",
  },
  {
    value: "USD",
    label: "US Dollar",
    symbol: "$",
  },
  {
    value: "EUR",
    label: "Euro",
    symbol: "€",
  },
  {
    value: "GBP",
    label: "British Pound",
    symbol: "£",
  },
];

/* ========================================
   DEFAULT SETTINGS
   ======================================== */

const defaultSettings = {
  language: "English",
  landingPage: "/home",

  dateFormat: "DD/MM/YYYY",
  timeFormat: "12-hour",
  timezone:
    "Asia/Kolkata",

  currency: "INR",
  numberFormat:
    "Indian",

  theme: "Light",
  density: "Balanced",
  pageSize: 25,

  reducedMotion: false,
  highContrast: false,
  largerText: false,

  rememberFilters: true,
  preserveSidebarState: true,
  showHelpfulTips: true,

  autoRefreshDashboard: true,
  refreshInterval: "5 minutes",

  confirmDestructiveActions: true,
  confirmStatusChanges: true,

  compactReports: false,
  includeReportTimestamp: true,
  showReportCompanyHeader: true,
};

function GeneralSettingsPage() {
  const [
    settings,
    setSettings,
  ] = useState(
    defaultSettings
  );

  const [
    savedSettings,
    setSavedSettings,
  ] = useState(
    defaultSettings
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    activeSection,
    setActiveSection,
  ] = useState("workspace");

  const [
    showSaveToast,
    setShowSaveToast,
  ] = useState(false);

  const [
    showResetModal,
    setShowResetModal,
  ] = useState(false);

  /* ========================================
     CHANGE DETECTION
     ======================================== */

  const hasChanges =
    useMemo(
      () =>
        JSON.stringify(
          settings
        ) !==
        JSON.stringify(
          savedSettings
        ),
      [
        settings,
        savedSettings,
      ]
    );

  /* ========================================
     UPDATE SETTING
     ======================================== */

  const updateSetting = (
    field,
    value
  ) => {
    setSettings(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  /* ========================================
     SAVE
     ======================================== */

  const saveSettings = () => {
    setSavedSettings({
      ...settings,
    });

    setShowSaveToast(true);

    window.setTimeout(
      () => {
        setShowSaveToast(
          false
        );
      },
      2200
    );
  };

  /* ========================================
     RESET
     ======================================== */

  const resetSettings = () => {
    setSettings({
      ...defaultSettings,
    });

    setSavedSettings({
      ...defaultSettings,
    });

    setShowResetModal(
      false
    );

    setShowSaveToast(
      true
    );

    window.setTimeout(
      () => {
        setShowSaveToast(
          false
        );
      },
      2200
    );
  };

  /* ========================================
     DISCARD
     ======================================== */

  const discardChanges =
    () => {
      setSettings({
        ...savedSettings,
      });
    };

  /* ========================================
     SEARCH
     ======================================== */

  const normalizedSearch =
    search
      .trim()
      .toLowerCase();

  const sectionMatches = (
    ...terms
  ) => {
    if (
      !normalizedSearch
    ) {
      return true;
    }

    return terms.some(
      (term) =>
        term
          .toLowerCase()
          .includes(
            normalizedSearch
          )
    );
  };

  const sections = [
    {
      id: "workspace",
      label:
        "Workspace",
      icon:
        LayoutDashboard,
    },
    {
      id: "regional",
      label:
        "Regional & Format",
      icon:
        Globe2,
    },
    {
      id: "appearance",
      label:
        "Appearance",
      icon:
        Palette,
    },
    {
      id: "behavior",
      label:
        "Working Preferences",
      icon:
        Settings,
    },
    {
      id: "reports",
      label:
        "Reports",
      icon:
        FileText,
    },
    {
      id: "accessibility",
      label:
        "Accessibility",
      icon:
        Accessibility,
    },
  ];

  return (
    <div className="general-settings-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="general-settings-header">
        <div>
          <p className="general-settings-eyebrow">
            Settings
          </p>

          <h1>
            General Settings
          </h1>

          <p>
            Configure your personal ERP
            workspace, display formats,
            interface behaviour,
            reporting preferences and
            accessibility options.
          </p>
        </div>

        <div className="general-settings-header-actions">
          {hasChanges && (
            <span className="general-settings-unsaved">
              Unsaved changes
            </span>
          )}

          <button
            type="button"
            className="general-settings-reset-button"
            onClick={() =>
              setShowResetModal(
                true
              )
            }
          >
            <RotateCcw
              size={14}
            />
            Reset
          </button>

          <button
            type="button"
            className="general-settings-save-button"
            disabled={
              !hasChanges
            }
            onClick={
              saveSettings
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
          INFORMATION CARD
          ======================================== */}

      <section className="general-settings-info-card">
        <div className="general-settings-info-icon">
          <Settings
            size={19}
          />
        </div>

        <div>
          <strong>
            Personal Workspace Settings
          </strong>

          <p>
            These preferences are
            designed to control how the
            ERP behaves for the signed-in
            user. Company-wide rules,
            users and permissions are
            managed separately.
          </p>
        </div>

        <span>
          User Level
        </span>
      </section>

      {/* ========================================
          SETTINGS LAYOUT
          ======================================== */}

      <section className="general-settings-layout">
        {/* ========================================
            LEFT NAVIGATION
            ======================================== */}

        <aside className="general-settings-nav">
          <div className="general-settings-nav-title">
            <span>
              Settings Menu
            </span>
          </div>

          {sections.map(
            (section) => {
              const Icon =
                section.icon;

              return (
                <button
                  key={
                    section.id
                  }
                  type="button"
                  className={
                    activeSection ===
                    section.id
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveSection(
                      section.id
                    )
                  }
                >
                  <Icon
                    size={16}
                  />

                  <span>
                    {
                      section.label
                    }
                  </span>

                  <ChevronDown
                    size={13}
                    className="general-settings-nav-chevron"
                  />
                </button>
              );
            }
          )}
        </aside>

        {/* ========================================
            CONTENT
            ======================================== */}

        <div className="general-settings-content">
          {/* ========================================
              SEARCH
              ======================================== */}

          <div className="general-settings-search">
            <Search
              size={16}
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search settings..."
            />

            {search && (
              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
              >
                <X
                  size={14}
                />
              </button>
            )}
          </div>

          {/* ========================================
              WORKSPACE
              ======================================== */}

          {(activeSection ===
            "workspace" ||
            normalizedSearch) &&
            sectionMatches(
              "workspace dashboard landing page startup home default page"
            ) && (
              <SettingsSection
                id="workspace"
                icon={
                  <LayoutDashboard
                    size={18}
                  />
                }
                title="Workspace"
                description="Configure how your ERP workspace opens and behaves."
              >
                <SettingBlock
                  title="Default Landing Page"
                  description="Choose which page should open after successful login."
                >
                  <div className="general-settings-option-grid">
                    {landingPageOptions.map(
                      (
                        option
                      ) => (
                        <ChoiceCard
                          key={
                            option.value
                          }
                          selected={
                            settings.landingPage ===
                            option.value
                          }
                          title={
                            option.label
                          }
                          description={
                            option.description
                          }
                          icon={
                            option.value ===
                            "/home"
                              ? Home
                              : LayoutDashboard
                          }
                          onClick={() =>
                            updateSetting(
                              "landingPage",
                              option.value
                            )
                          }
                        />
                      )
                    )}
                  </div>
                </SettingBlock>

                <SettingRow
                  icon={
                    <Eye
                      size={17}
                    />
                  }
                  title="Remember Filters"
                  description="Keep your selected table and report filters when returning to a page."
                >
                  <Toggle
                    checked={
                      settings.rememberFilters
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "rememberFilters",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <LayoutDashboard
                      size={17}
                    />
                  }
                  title="Preserve Sidebar State"
                  description="Remember which sidebar dropdown was open while you work."
                >
                  <Toggle
                    checked={
                      settings.preserveSidebarState
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "preserveSidebarState",
                        value
                      )
                    }
                  />
                </SettingRow>
              </SettingsSection>
            )}

          {/* ========================================
              REGIONAL
              ======================================== */}

          {(activeSection ===
            "regional" ||
            normalizedSearch) &&
            sectionMatches(
              "regional language currency date time timezone number format"
            ) && (
              <SettingsSection
                id="regional"
                icon={
                  <Globe2
                    size={18}
                  />
                }
                title="Regional & Formatting"
                description="Control language, dates, time, currency and number display."
              >
                <div className="general-settings-two-column">
                  <SelectSetting
                    icon={
                      <Languages
                        size={17}
                      />
                    }
                    label="Language"
                    description="Interface language."
                    value={
                      settings.language
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "language",
                        value
                      )
                    }
                    options={
                      languageOptions
                    }
                  />

                  <SelectSetting
                    icon={
                      <Clock3
                        size={17}
                      />
                    }
                    label="Timezone"
                    description="Used for ERP timestamps."
                    value={
                      settings.timezone
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "timezone",
                        value
                      )
                    }
                    options={[
                      "Asia/Kolkata",
                      "UTC",
                      "America/New_York",
                      "America/Los_Angeles",
                      "Europe/London",
                      "Asia/Dubai",
                    ]}
                  />
                </div>

                <SettingBlock
                  title="Date Format"
                  description="Choose how dates appear throughout the ERP."
                >
                  <div className="general-settings-format-grid">
                    {dateFormats.map(
                      (
                        option
                      ) => (
                        <FormatCard
                          key={
                            option.value
                          }
                          title={
                            option.value
                          }
                          example={
                            option.example
                          }
                          selected={
                            settings.dateFormat ===
                            option.value
                          }
                          onClick={() =>
                            updateSetting(
                              "dateFormat",
                              option.value
                            )
                          }
                        />
                      )
                    )}
                  </div>
                </SettingBlock>

                <SettingBlock
                  title="Time Format"
                  description="Choose between 12-hour and 24-hour time."
                >
                  <div className="general-settings-format-grid small">
                    {timeFormats.map(
                      (
                        option
                      ) => (
                        <FormatCard
                          key={
                            option.value
                          }
                          title={
                            option.value
                          }
                          example={
                            option.example
                          }
                          selected={
                            settings.timeFormat ===
                            option.value
                          }
                          onClick={() =>
                            updateSetting(
                              "timeFormat",
                              option.value
                            )
                          }
                        />
                      )
                    )}
                  </div>
                </SettingBlock>

                <div className="general-settings-two-column">
                  <div className="general-settings-field-card">
                    <div className="general-settings-field-heading">
                      <span>
                        Currency
                      </span>

                      <p>
                        Default monetary
                        display.
                      </p>
                    </div>

                    <select
                      value={
                        settings.currency
                      }
                      onChange={(
                        event
                      ) =>
                        updateSetting(
                          "currency",
                          event
                            .target
                            .value
                        )
                      }
                    >
                      {currencyOptions.map(
                        (
                          option
                        ) => (
                          <option
                            key={
                              option.value
                            }
                            value={
                              option.value
                            }
                          >
                            {
                              option.symbol
                            }{" "}
                            {
                              option.label
                            }{" "}
                            (
                            {
                              option.value
                            }
                            )
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="general-settings-field-card">
                    <div className="general-settings-field-heading">
                      <span>
                        Number Format
                      </span>

                      <p>
                        Choose digit
                        grouping style.
                      </p>
                    </div>

                    <select
                      value={
                        settings.numberFormat
                      }
                      onChange={(
                        event
                      ) =>
                        updateSetting(
                          "numberFormat",
                          event
                            .target
                            .value
                        )
                      }
                    >
                      <option value="Indian">
                        Indian —
                        1,00,000
                      </option>

                      <option value="International">
                        International —
                        100,000
                      </option>
                    </select>
                  </div>
                </div>
              </SettingsSection>
            )}

          {/* ========================================
              APPEARANCE
              ======================================== */}

          {(activeSection ===
            "appearance" ||
            normalizedSearch) &&
            sectionMatches(
              "appearance theme light dark system density table rows interface display"
            ) && (
              <SettingsSection
                id="appearance"
                icon={
                  <Palette
                    size={18}
                  />
                }
                title="Appearance"
                description="Adjust the visual presentation of your ERP workspace."
              >
                <SettingBlock
                  title="Interface Theme"
                  description="Select your preferred workspace appearance."
                >
                  <div className="general-settings-theme-grid">
                    <ThemeCard
                      icon={
                        Sun
                      }
                      title="Light"
                      description="Bright workspace for regular use."
                      selected={
                        settings.theme ===
                        "Light"
                      }
                      onClick={() =>
                        updateSetting(
                          "theme",
                          "Light"
                        )
                      }
                    />

                    <ThemeCard
                      icon={
                        Moon
                      }
                      title="Dark"
                      description="Dark interface for low-light environments."
                      selected={
                        settings.theme ===
                        "Dark"
                      }
                      onClick={() =>
                        updateSetting(
                          "theme",
                          "Dark"
                        )
                      }
                    />

                    <ThemeCard
                      icon={
                        Monitor
                      }
                      title="System"
                      description="Follow your device appearance."
                      selected={
                        settings.theme ===
                        "System"
                      }
                      onClick={() =>
                        updateSetting(
                          "theme",
                          "System"
                        )
                      }
                    />
                  </div>
                </SettingBlock>

                <SettingBlock
                  title="Workspace Density"
                  description="Control spacing across tables, forms and cards."
                >
                  <div className="general-settings-density-grid">
                    {densityOptions.map(
                      (
                        option
                      ) => (
                        <DensityCard
                          key={
                            option.value
                          }
                          title={
                            option.value
                          }
                          description={
                            option.description
                          }
                          selected={
                            settings.density ===
                            option.value
                          }
                          onClick={() =>
                            updateSetting(
                              "density",
                              option.value
                            )
                          }
                        />
                      )
                    )}
                  </div>
                </SettingBlock>

                <div className="general-settings-field-card">
                  <div className="general-settings-field-heading">
                    <span>
                      Default Rows Per
                      Page
                    </span>

                    <p>
                      Number of records
                      shown before table
                      pagination.
                    </p>
                  </div>

                  <select
                    value={
                      settings.pageSize
                    }
                    onChange={(
                      event
                    ) =>
                      updateSetting(
                        "pageSize",
                        Number(
                          event
                            .target
                            .value
                        )
                      )
                    }
                  >
                    {pageSizeOptions.map(
                      (
                        amount
                      ) => (
                        <option
                          key={
                            amount
                          }
                          value={
                            amount
                          }
                        >
                          {
                            amount
                          }{" "}
                          rows
                        </option>
                      )
                    )}
                  </select>
                </div>
              </SettingsSection>
            )}

          {/* ========================================
              WORKING PREFERENCES
              ======================================== */}

          {(activeSection ===
            "behavior" ||
            normalizedSearch) &&
            sectionMatches(
              "working preferences behavior refresh dashboard confirmations tips status changes"
            ) && (
              <SettingsSection
                id="behavior"
                icon={
                  <Settings
                    size={18}
                  />
                }
                title="Working Preferences"
                description="Choose how common ERP interactions should behave."
              >
                <SettingRow
                  icon={
                    <LayoutDashboard
                      size={17}
                    />
                  }
                  title="Auto Refresh Dashboard"
                  description="Automatically refresh dashboard information while the page remains open."
                >
                  <Toggle
                    checked={
                      settings.autoRefreshDashboard
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "autoRefreshDashboard",
                        value
                      )
                    }
                  />
                </SettingRow>

                {settings.autoRefreshDashboard && (
                  <div className="general-settings-inline-setting">
                    <div>
                      <span>
                        Refresh
                        Interval
                      </span>

                      <p>
                        Choose how often
                        dashboard data
                        should refresh.
                      </p>
                    </div>

                    <select
                      value={
                        settings.refreshInterval
                      }
                      onChange={(
                        event
                      ) =>
                        updateSetting(
                          "refreshInterval",
                          event
                            .target
                            .value
                        )
                      }
                    >
                      <option>
                        1 minute
                      </option>

                      <option>
                        5 minutes
                      </option>

                      <option>
                        10 minutes
                      </option>

                      <option>
                        15 minutes
                      </option>
                    </select>
                  </div>
                )}

                <SettingRow
                  icon={
                    <Info
                      size={17}
                    />
                  }
                  title="Helpful Tips"
                  description="Show contextual guidance and hints on complex ERP pages."
                >
                  <Toggle
                    checked={
                      settings.showHelpfulTips
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "showHelpfulTips",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <Check
                      size={17}
                    />
                  }
                  title="Confirm Destructive Actions"
                  description="Require confirmation before delete, cancel or irreversible actions."
                >
                  <Toggle
                    checked={
                      settings.confirmDestructiveActions
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "confirmDestructiveActions",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <Bell
                      size={17}
                    />
                  }
                  title="Confirm Important Status Changes"
                  description="Ask for confirmation before changing critical workflow states."
                >
                  <Toggle
                    checked={
                      settings.confirmStatusChanges
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "confirmStatusChanges",
                        value
                      )
                    }
                  />
                </SettingRow>
              </SettingsSection>
            )}

          {/* ========================================
              REPORTS
              ======================================== */}

          {(activeSection ===
            "reports" ||
            normalizedSearch) &&
            sectionMatches(
              "reports exports print timestamp company header compact pdf"
            ) && (
              <SettingsSection
                id="reports"
                icon={
                  <FileText
                    size={18}
                  />
                }
                title="Report Preferences"
                description="Control default presentation of generated reports and exports."
              >
                <SettingRow
                  icon={
                    <TableProperties
                      size={17}
                    />
                  }
                  title="Compact Report Layout"
                  description="Reduce spacing in generated reports to fit more rows on each page."
                >
                  <Toggle
                    checked={
                      settings.compactReports
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "compactReports",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <Clock3
                      size={17}
                    />
                  }
                  title="Include Generated Timestamp"
                  description="Show the report generation date and time on exports."
                >
                  <Toggle
                    checked={
                      settings.includeReportTimestamp
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "includeReportTimestamp",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <FileText
                      size={17}
                    />
                  }
                  title="Show Company Header"
                  description="Include company branding and identification on generated reports."
                >
                  <Toggle
                    checked={
                      settings.showReportCompanyHeader
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "showReportCompanyHeader",
                        value
                      )
                    }
                  />
                </SettingRow>
              </SettingsSection>
            )}

          {/* ========================================
              ACCESSIBILITY
              ======================================== */}

          {(activeSection ===
            "accessibility" ||
            normalizedSearch) &&
            sectionMatches(
              "accessibility motion contrast text font readability"
            ) && (
              <SettingsSection
                id="accessibility"
                icon={
                  <Accessibility
                    size={18}
                  />
                }
                title="Accessibility"
                description="Make the ERP interface more comfortable and accessible."
              >
                <SettingRow
                  icon={
                    <Accessibility
                      size={17}
                    />
                  }
                  title="Reduced Motion"
                  description="Reduce non-essential interface animation and movement."
                >
                  <Toggle
                    checked={
                      settings.reducedMotion
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "reducedMotion",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <Eye
                      size={17}
                    />
                  }
                  title="High Contrast"
                  description="Increase interface contrast for improved visibility."
                >
                  <Toggle
                    checked={
                      settings.highContrast
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "highContrast",
                        value
                      )
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={
                    <Languages
                      size={17}
                    />
                  }
                  title="Larger Interface Text"
                  description="Increase text size throughout the ERP interface."
                >
                  <Toggle
                    checked={
                      settings.largerText
                    }
                    onChange={(
                      value
                    ) =>
                      updateSetting(
                        "largerText",
                        value
                      )
                    }
                  />
                </SettingRow>
              </SettingsSection>
            )}

          {/* ========================================
              SEARCH EMPTY
              ======================================== */}

          {normalizedSearch &&
            ![
              "workspace dashboard landing page startup home default page",
              "regional language currency date time timezone number format",
              "appearance theme light dark system density table rows interface display",
              "working preferences behavior refresh dashboard confirmations tips status changes",
              "reports exports print timestamp company header compact pdf",
              "accessibility motion contrast text font readability",
            ].some(
              (group) =>
                group.includes(
                  normalizedSearch
                )
            ) && (
              <div className="general-settings-search-empty">
                <Search
                  size={24}
                />

                <h3>
                  No settings found
                </h3>

                <p>
                  Try searching for
                  language, date, theme,
                  reports, dashboard or
                  accessibility.
                </p>
              </div>
            )}
        </div>
      </section>

      {/* ========================================
          BOTTOM SAVE BAR
          ======================================== */}

      {hasChanges && (
        <div className="general-settings-save-bar">
          <div>
            <strong>
              You have unsaved changes
            </strong>

            <span>
              Save your preferences
              before leaving this page.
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
              <Save
                size={14}
              />
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* ========================================
          SAVE TOAST
          ======================================== */}

      {showSaveToast && (
        <div className="general-settings-toast">
          <div>
            <Check
              size={16}
            />
          </div>

          <span>
            Settings saved
            successfully.
          </span>
        </div>
      )}

      {/* ========================================
          RESET MODAL
          ======================================== */}

      {showResetModal && (
        <div
          className="general-settings-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setShowResetModal(
                false
              );
            }
          }}
        >
          <div className="general-settings-modal">
            <div className="general-settings-modal-header">
              <div>
                <p>
                  RESET SETTINGS
                </p>

                <h2>
                  Restore Defaults?
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowResetModal(
                    false
                  )
                }
              >
                <X
                  size={18}
                />
              </button>
            </div>

            <div className="general-settings-modal-body">
              <div className="general-settings-reset-warning">
                <RotateCcw
                  size={20}
                />

                <div>
                  <strong>
                    Reset General
                    Settings
                  </strong>

                  <p>
                    Your workspace,
                    display, regional,
                    report and
                    accessibility
                    preferences will
                    return to their
                    default values.
                  </p>
                </div>
              </div>

              <div className="general-settings-reset-list">
                <ResetItem
                  text="Workspace and landing-page preferences"
                />

                <ResetItem
                  text="Regional, currency and formatting preferences"
                />

                <ResetItem
                  text="Theme, density and table display preferences"
                />

                <ResetItem
                  text="Report and accessibility preferences"
                />
              </div>
            </div>

            <div className="general-settings-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setShowResetModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="danger"
                onClick={
                  resetSettings
                }
              >
                <RotateCcw
                  size={14}
                />
                Reset Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================
   SETTINGS SECTION
   ======================================== */

function SettingsSection({
  id,
  icon,
  title,
  description,
  children,
}) {
  return (
    <section
      id={id}
      className="general-settings-section"
    >
      <div className="general-settings-section-header">
        <div className="general-settings-section-icon">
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

      <div className="general-settings-section-body">
        {children}
      </div>
    </section>
  );
}

/* ========================================
   SETTING BLOCK
   ======================================== */

function SettingBlock({
  title,
  description,
  children,
}) {
  return (
    <div className="general-settings-block">
      <div className="general-settings-block-heading">
        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}

/* ========================================
   SETTING ROW
   ======================================== */

function SettingRow({
  icon,
  title,
  description,
  children,
}) {
  return (
    <div className="general-settings-row">
      <div className="general-settings-row-main">
        <div className="general-settings-row-icon">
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

      <div className="general-settings-row-control">
        {children}
      </div>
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
      className={`general-settings-toggle ${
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
   CHOICE CARD
   ======================================== */

function ChoiceCard({
  selected,
  title,
  description,
  icon,
  onClick,
}) {
  const Icon =
    icon;

  return (
    <button
      type="button"
      className={`general-settings-choice-card ${
        selected
          ? "selected"
          : ""
      }`}
      onClick={onClick}
    >
      <div className="general-settings-choice-top">
        <div>
          <Icon
            size={17}
          />
        </div>

        {selected && (
          <span>
            <Check
              size={12}
            />
          </span>
        )}
      </div>

      <strong>
        {title}
      </strong>

      <p>
        {description}
      </p>
    </button>
  );
}

/* ========================================
   FORMAT CARD
   ======================================== */

function FormatCard({
  title,
  example,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`general-settings-format-card ${
        selected
          ? "selected"
          : ""
      }`}
      onClick={onClick}
    >
      <CalendarDays
        size={16}
      />

      <div>
        <strong>
          {title}
        </strong>

        <span>
          {example}
        </span>
      </div>

      {selected && (
        <Check
          size={14}
        />
      )}
    </button>
  );
}

/* ========================================
   THEME CARD
   ======================================== */

function ThemeCard({
  icon,
  title,
  description,
  selected,
  onClick,
}) {
  const Icon =
    icon;

  return (
    <button
      type="button"
      className={`general-settings-theme-card ${
        selected
          ? "selected"
          : ""
      }`}
      onClick={onClick}
    >
      <div className="general-settings-theme-preview">
        <div className={`general-settings-theme-window ${title.toLowerCase()}`}>
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="general-settings-theme-info">
        <Icon
          size={15}
        />

        <div>
          <strong>
            {title}
          </strong>

          <p>
            {description}
          </p>
        </div>
      </div>

      {selected && (
        <span className="general-settings-theme-selected">
          <Check
            size={12}
          />
        </span>
      )}
    </button>
  );
}

/* ========================================
   DENSITY CARD
   ======================================== */

function DensityCard({
  title,
  description,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`general-settings-density-card ${
        selected
          ? "selected"
          : ""
      }`}
      onClick={onClick}
    >
      <TableProperties
        size={17}
      />

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>
      </div>

      {selected && (
        <Check
          size={14}
        />
      )}
    </button>
  );
}

/* ========================================
   SELECT SETTING
   ======================================== */

function SelectSetting({
  icon,
  label,
  description,
  value,
  onChange,
  options,
}) {
  return (
    <div className="general-settings-field-card">
      <div className="general-settings-field-icon">
        {icon}
      </div>

      <div className="general-settings-field-heading">
        <span>
          {label}
        </span>

        <p>
          {description}
        </p>
      </div>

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
    </div>
  );
}

/* ========================================
   RESET ITEM
   ======================================== */

function ResetItem({
  text,
}) {
  return (
    <div className="general-settings-reset-item">
      <Check
        size={14}
      />

      <span>
        {text}
      </span>
    </div>
  );
}

export default GeneralSettingsPage;