import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  Bell,
  Check,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Laptop,
  LockKeyhole,
  Mail,
  MonitorSmartphone,
  Save,
  ShieldCheck,
  Smartphone,
  UserRoundCheck,
  X,
} from "lucide-react";

import "../../styles/settings/SecurityPreferencesPage.css";

const defaultSecuritySettings = {
  twoFactorEnabled: true,
  loginAlerts: true,
  suspiciousActivityAlerts: true,
  sessionTimeout: "30 minutes",
  requirePasswordForSensitiveActions: true,
  requirePasswordForExports: false,
  rememberTrustedDevice: true,
  emailSecurityAlerts: true,
  inAppSecurityAlerts: true,
  hideSensitiveValues: false,
};

const activeSessions = [
  {
    id: "SS-001",
    device: "MacBook Pro",
    browser: "Google Chrome",
    location: "Current device",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "SS-002",
    device: "iPhone",
    browser: "ChatGPT Web Session",
    location: "Recent session",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "SS-003",
    device: "Windows Desktop",
    browser: "Microsoft Edge",
    location: "Previous session",
    lastActive: "3 days ago",
    current: false,
  },
];

function SecurityPreferencesPage() {
  const [
    settings,
    setSettings,
  ] = useState(
    defaultSecuritySettings
  );

  const [
    savedSettings,
    setSavedSettings,
  ] = useState(
    defaultSecuritySettings
  );

  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [
    showCurrentPassword,
    setShowCurrentPassword,
  ] = useState(false);

  const [
    showNewPassword,
    setShowNewPassword,
  ] = useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [
    sessions,
    setSessions,
  ] = useState(
    activeSessions
  );

  const [
    showPasswordModal,
    setShowPasswordModal,
  ] = useState(false);

  const [
    showSessionModal,
    setShowSessionModal,
  ] = useState(false);

  const [
    selectedSession,
    setSelectedSession,
  ] = useState(null);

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
      [
        settings,
        savedSettings,
      ]
    );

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

  const saveSettings = () => {
    setSavedSettings({
      ...settings,
    });

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  const discardChanges = () => {
    setSettings({
      ...savedSettings,
    });
  };

  const openTerminateSession = (
    session
  ) => {
    setSelectedSession(
      session
    );
    setShowSessionModal(
      true
    );
  };

  const terminateSession = () => {
    if (
      !selectedSession ||
      selectedSession.current
    ) {
      return;
    }

    setSessions(
      (current) =>
        current.filter(
          (item) =>
            item.id !==
            selectedSession.id
        )
    );

    setShowSessionModal(
      false
    );
    setSelectedSession(
      null
    );

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  const changePassword = () => {
    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      return;
    }

    if (
      newPassword !==
      confirmPassword
    ) {
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordModal(
      false
    );

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  return (
    <div className="security-preferences-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="security-preferences-header">
        <div>
          <p className="security-preferences-eyebrow">
            Settings
          </p>

          <h1>
            Security & Preferences
          </h1>

          <p>
            Manage personal account
            protection, login safeguards,
            device sessions, security
            alerts and sensitive-action
            preferences.
          </p>
        </div>

        <div className="security-preferences-header-actions">
          {hasChanges && (
            <span className="security-preferences-unsaved">
              Unsaved changes
            </span>
          )}

          <button
            type="button"
            className="security-preferences-save-button"
            disabled={
              !hasChanges
            }
            onClick={
              saveSettings
            }
          >
            <Save size={14} />
            Save Changes
          </button>
        </div>
      </section>

      {/* ========================================
          SECURITY STATUS
          ======================================== */}

      <section className="security-status-grid">
        <StatusCard
          icon={
            <ShieldCheck
              size={20}
            />
          }
          title="Account Protection"
          value="Strong"
          description="Core protections enabled"
          type="strong"
        />

        <StatusCard
          icon={
            <Fingerprint
              size={20}
            />
          }
          title="Two-Factor Authentication"
          value={
            settings.twoFactorEnabled
              ? "Enabled"
              : "Disabled"
          }
          description="Additional login verification"
          type={
            settings.twoFactorEnabled
              ? "strong"
              : "warning"
          }
        />

        <StatusCard
          icon={
            <MonitorSmartphone
              size={20}
            />
          }
          title="Active Sessions"
          value={
            sessions.length
          }
          description="Signed-in devices"
          type="information"
        />

        <StatusCard
          icon={
            <Bell size={20} />
          }
          title="Security Alerts"
          value={
            settings.loginAlerts
              ? "Active"
              : "Limited"
          }
          description="Login and activity notifications"
          type="information"
        />
      </section>

      {/* ========================================
          ACCOUNT SECURITY
          ======================================== */}

      <section className="security-preferences-panel">
        <div className="security-preferences-panel-header">
          <div>
            <h2>
              Account Security
            </h2>

            <p>
              Protect your account and
              authentication credentials.
            </p>
          </div>

          <ShieldCheck
            size={18}
          />
        </div>

        <div className="security-preferences-panel-body">
          <SecurityRow
            icon={
              <KeyRound
                size={17}
              />
            }
            title="Password"
            description="Update your account password regularly and use a strong unique password."
          >
            <button
              type="button"
              className="security-secondary-button"
              onClick={() =>
                setShowPasswordModal(
                  true
                )
              }
            >
              Change Password
            </button>
          </SecurityRow>

          <SecurityRow
            icon={
              <Fingerprint
                size={17}
              />
            }
            title="Two-Factor Authentication"
            description="Require an additional verification step during login."
          >
            <Toggle
              checked={
                settings.twoFactorEnabled
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "twoFactorEnabled",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <UserRoundCheck
                size={17}
              />
            }
            title="Remember Trusted Device"
            description="Allow approved devices to reduce repeated security verification."
          >
            <Toggle
              checked={
                settings.rememberTrustedDevice
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "rememberTrustedDevice",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <LockKeyhole
                size={17}
              />
            }
            title="Require Password for Sensitive Actions"
            description="Ask for password verification before highly sensitive account actions."
          >
            <Toggle
              checked={
                settings.requirePasswordForSensitiveActions
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "requirePasswordForSensitiveActions",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <Eye size={17} />
            }
            title="Hide Sensitive Values"
            description="Mask selected financial or confidential values until explicitly revealed."
          >
            <Toggle
              checked={
                settings.hideSensitiveValues
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "hideSensitiveValues",
                  value
                )
              }
            />
          </SecurityRow>
        </div>
      </section>

      {/* ========================================
          LOGIN PROTECTION
          ======================================== */}

      <section className="security-preferences-panel">
        <div className="security-preferences-panel-header">
          <div>
            <h2>
              Login Protection
            </h2>

            <p>
              Configure session and login
              behaviour for your account.
            </p>
          </div>

          <LockKeyhole
            size={18}
          />
        </div>

        <div className="security-preferences-panel-body">
          <SecurityRow
            icon={
              <Bell size={17} />
            }
            title="Login Alerts"
            description="Receive a notification when your account signs in from a new or unrecognized session."
          >
            <Toggle
              checked={
                settings.loginAlerts
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "loginAlerts",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <AlertTriangle
                size={17}
              />
            }
            title="Suspicious Activity Alerts"
            description="Receive alerts for unusual login or account activity."
          >
            <Toggle
              checked={
                settings.suspiciousActivityAlerts
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "suspiciousActivityAlerts",
                  value
                )
              }
            />
          </SecurityRow>

          <div className="security-select-row">
            <div className="security-row-main">
              <div className="security-row-icon">
                <MonitorSmartphone
                  size={17}
                />
              </div>

              <div>
                <strong>
                  Session Timeout
                </strong>

                <p>
                  Automatically sign out
                  after a period of
                  inactivity.
                </p>
              </div>
            </div>

            <select
              value={
                settings.sessionTimeout
              }
              onChange={(
                event
              ) =>
                updateSetting(
                  "sessionTimeout",
                  event.target.value
                )
              }
            >
              <option>
                15 minutes
              </option>

              <option>
                30 minutes
              </option>

              <option>
                1 hour
              </option>

              <option>
                4 hours
              </option>

              <option>
                End of workday
              </option>
            </select>
          </div>
        </div>
      </section>

      {/* ========================================
          ALERT PREFERENCES
          ======================================== */}

      <section className="security-preferences-panel">
        <div className="security-preferences-panel-header">
          <div>
            <h2>
              Security Alert Preferences
            </h2>

            <p>
              Choose where important
              account-security alerts are
              delivered.
            </p>
          </div>

          <Bell size={18} />
        </div>

        <div className="security-preferences-panel-body">
          <SecurityRow
            icon={
              <Mail size={17} />
            }
            title="Email Security Alerts"
            description="Send important login and account security alerts to your registered email."
          >
            <Toggle
              checked={
                settings.emailSecurityAlerts
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "emailSecurityAlerts",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <Bell size={17} />
            }
            title="In-App Security Alerts"
            description="Show security alerts inside the ERP Notifications center."
          >
            <Toggle
              checked={
                settings.inAppSecurityAlerts
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "inAppSecurityAlerts",
                  value
                )
              }
            />
          </SecurityRow>
        </div>
      </section>

      {/* ========================================
          SENSITIVE ACTIONS
          ======================================== */}

      <section className="security-preferences-panel">
        <div className="security-preferences-panel-header">
          <div>
            <h2>
              Sensitive Action Controls
            </h2>

            <p>
              Add extra verification to
              higher-risk ERP actions.
            </p>
          </div>

          <KeyRound
            size={18}
          />
        </div>

        <div className="security-preferences-panel-body">
          <SecurityRow
            icon={
              <LockKeyhole
                size={17}
              />
            }
            title="Verify Sensitive Account Actions"
            description="Require identity verification before changing security settings."
          >
            <Toggle
              checked={
                settings.requirePasswordForSensitiveActions
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "requirePasswordForSensitiveActions",
                  value
                )
              }
            />
          </SecurityRow>

          <SecurityRow
            icon={
              <Eye size={17} />
            }
            title="Verify Before Sensitive Exports"
            description="Request additional verification before exporting confidential ERP data."
          >
            <Toggle
              checked={
                settings.requirePasswordForExports
              }
              onChange={(
                value
              ) =>
                updateSetting(
                  "requirePasswordForExports",
                  value
                )
              }
            />
          </SecurityRow>
        </div>
      </section>

      {/* ========================================
          ACTIVE SESSIONS
          ======================================== */}

      <section className="security-preferences-panel">
        <div className="security-preferences-panel-header">
          <div>
            <h2>
              Active Sessions
            </h2>

            <p>
              Review devices currently or
              recently signed into your
              ERP account.
            </p>
          </div>

          <span className="security-session-count">
            {sessions.length}
            {" "}
            Sessions
          </span>
        </div>

        <div className="security-session-list">
          {sessions.map(
            (session) => (
              <SessionItem
                key={
                  session.id
                }
                session={
                  session
                }
                onTerminate={() =>
                  openTerminateSession(
                    session
                  )
                }
              />
            )
          )}
        </div>
      </section>

      {/* ========================================
          SECURITY INFORMATION
          ======================================== */}

      <section className="security-information-card">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Security Architecture
          </strong>

          <p>
            Final security controls must
            be enforced by the backend,
            not only by this interface.
            Password verification,
            sessions, authentication,
            authorization and sensitive
            actions should always be
            validated server-side.
          </p>
        </div>

        <span>
          Backend Enforced
        </span>
      </section>

      {/* ========================================
          SAVE BAR
          ======================================== */}

      {hasChanges && (
        <div className="security-save-bar">
          <div>
            <strong>
              Security preferences
              changed
            </strong>

            <span>
              Save before leaving this
              page.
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
        <div className="security-toast">
          <div>
            <Check size={16} />
          </div>

          <span>
            Security settings updated.
          </span>
        </div>
      )}

      {/* ========================================
          PASSWORD MODAL
          ======================================== */}

      {showPasswordModal && (
        <div
          className="security-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setShowPasswordModal(
                false
              );
            }
          }}
        >
          <div className="security-modal">
            <div className="security-modal-header">
              <div>
                <p>
                  ACCOUNT SECURITY
                </p>

                <h2>
                  Change Password
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowPasswordModal(
                    false
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="security-modal-body">
              <PasswordField
                label="Current Password"
                value={
                  currentPassword
                }
                setValue={
                  setCurrentPassword
                }
                visible={
                  showCurrentPassword
                }
                setVisible={
                  setShowCurrentPassword
                }
              />

              <PasswordField
                label="New Password"
                value={
                  newPassword
                }
                setValue={
                  setNewPassword
                }
                visible={
                  showNewPassword
                }
                setVisible={
                  setShowNewPassword
                }
              />

              <PasswordField
                label="Confirm New Password"
                value={
                  confirmPassword
                }
                setValue={
                  setConfirmPassword
                }
                visible={
                  showConfirmPassword
                }
                setVisible={
                  setShowConfirmPassword
                }
              />

              <div className="security-password-guidance">
                <ShieldCheck
                  size={18}
                />

                <div>
                  <strong>
                    Password Guidance
                  </strong>

                  <p>
                    Use a long unique
                    password and avoid
                    reusing passwords from
                    other systems.
                  </p>
                </div>
              </div>
            </div>

            <div className="security-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setShowPasswordModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary"
                disabled={
                  !currentPassword ||
                  !newPassword ||
                  !confirmPassword ||
                  newPassword !==
                    confirmPassword
                }
                onClick={
                  changePassword
                }
              >
                <KeyRound
                  size={14}
                />
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          TERMINATE SESSION MODAL
          ======================================== */}

      {showSessionModal &&
        selectedSession && (
          <div
            className="security-modal-backdrop"
            onClick={(event) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                setShowSessionModal(
                  false
                );
              }
            }}
          >
            <div className="security-modal small">
              <div className="security-modal-header">
                <div>
                  <p>
                    SESSION SECURITY
                  </p>

                  <h2>
                    Sign Out Device?
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowSessionModal(
                      false
                    )
                  }
                >
                  <X size={18} />
                </button>
              </div>

              <div className="security-modal-body">
                <div className="security-session-warning">
                  <AlertTriangle
                    size={20}
                  />

                  <div>
                    <strong>
                      {
                        selectedSession.device
                      }
                    </strong>

                    <p>
                      This device will be
                      signed out and will
                      need to authenticate
                      again before
                      accessing the ERP.
                    </p>
                  </div>
                </div>
              </div>

              <div className="security-modal-footer">
                <button
                  type="button"
                  onClick={() =>
                    setShowSessionModal(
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
                    terminateSession
                  }
                >
                  Sign Out Device
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

function StatusCard({
  icon,
  title,
  value,
  description,
  type,
}) {
  return (
    <div
      className={`security-status-card ${type}`}
    >
      <div className="security-status-icon">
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
          {description}
        </span>
      </div>
    </div>
  );
}

function SecurityRow({
  icon,
  title,
  description,
  children,
}) {
  return (
    <div className="security-row">
      <div className="security-row-main">
        <div className="security-row-icon">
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

      <div className="security-row-control">
        {children}
      </div>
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
      aria-checked={
        checked
      }
      className={`security-toggle ${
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

function SessionItem({
  session,
  onTerminate,
}) {
  return (
    <div className="security-session-item">
      <div className="security-session-device-icon">
        {session.device
          .toLowerCase()
          .includes("iphone") ? (
          <Smartphone
            size={18}
          />
        ) : (
          <Laptop size={18} />
        )}
      </div>

      <div className="security-session-main">
        <div className="security-session-title">
          <strong>
            {session.device}
          </strong>

          {session.current && (
            <span>
              Current
            </span>
          )}
        </div>

        <p>
          {session.browser}
        </p>

        <div className="security-session-meta">
          <span>
            {session.location}
          </span>

          <span>
            {session.lastActive}
          </span>
        </div>
      </div>

      {!session.current && (
        <button
          type="button"
          onClick={
            onTerminate
          }
        >
          Sign Out
        </button>
      )}
    </div>
  );
}

function PasswordField({
  label,
  value,
  setValue,
  visible,
  setVisible,
}) {
  return (
    <div className="security-password-field">
      <label>
        {label}
      </label>

      <div>
        <LockKeyhole
          size={15}
        />

        <input
          type={
            visible
              ? "text"
              : "password"
          }
          value={value}
          onChange={(event) =>
            setValue(
              event.target.value
            )
          }
          placeholder={`Enter ${label.toLowerCase()}`}
        />

        <button
          type="button"
          onClick={() =>
            setVisible(
              (current) =>
                !current
            )
          }
          aria-label={
            visible
              ? "Hide password"
              : "Show password"
          }
        >
          {visible ? (
            <EyeOff
              size={15}
            />
          ) : (
            <Eye size={15} />
          )}
        </button>
      </div>
    </div>
  );
}

export default SecurityPreferencesPage;