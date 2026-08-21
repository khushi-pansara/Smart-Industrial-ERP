import {
  useMemo,
  useState,
} from "react";

import {
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  ChevronRight,
  CircleAlert,
  Copy,
  CreditCard,
  FileCheck2,
  FileText,
  Landmark,
  MapPin,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
  X,
} from "lucide-react";

import "../../styles/companyManagement/CompanyManagementOverviewPage.css";

/* ========================================
   COMPANY INFORMATION
   ======================================== */

const companyProfile = {
  legalName:
    "CPPL Industries Private Limited",
  displayName:
    "CPPL Industries",
  companyCode:
    "CPPL",
  businessType:
    "Manufacturing",
  industry:
    "Industrial Plastics & Extrusion",
  status:
    "Active",
  financialYear:
    "2026–27",
  registeredOffice:
    "Vadodara, Gujarat, India",
  primaryPlant:
    "Vadodara Manufacturing Unit",
  primaryEmail:
    "accounts@cpplindustries.com",
  primaryPhone:
    "+91 98765 43210",
};

/* ========================================
   REGISTRATION DETAILS
   ======================================== */

const registrationDetails = [
  {
    id: "REG-001",
    label: "GST Number",
    value:
      "24ABCDE1234F1Z5",
    category:
      "Tax Registration",
    status:
      "Verified",
    updated:
      "12 Aug 2026",
  },
  {
    id: "REG-002",
    label: "PAN",
    value:
      "ABCDE1234F",
    category:
      "Tax Identity",
    status:
      "Verified",
    updated:
      "12 Aug 2026",
  },
  {
    id: "REG-003",
    label: "CIN",
    value:
      "U25209GJ2020PTC123456",
    category:
      "Company Registration",
    status:
      "Verified",
    updated:
      "10 Aug 2026",
  },
  {
    id: "REG-004",
    label: "Udyam Registration",
    value:
      "UDYAM-GJ-24-0012345",
    category:
      "MSME Registration",
    status:
      "Verified",
    updated:
      "05 Aug 2026",
  },
];

/* ========================================
   BANK DETAILS
   ======================================== */

const bankAccounts = [
  {
    id: "BANK-001",
    bankName:
      "HDFC Bank",
    accountName:
      "CPPL Industries Private Limited",
    accountNumber:
      "50200012345678",
    accountType:
      "Current Account",
    ifsc:
      "HDFC0001234",
    branch:
      "Vadodara Main Branch",
    status:
      "Primary",
  },
  {
    id: "BANK-002",
    bankName:
      "ICICI Bank",
    accountName:
      "CPPL Industries Private Limited",
    accountNumber:
      "104805009812",
    accountType:
      "Current Account",
    ifsc:
      "ICIC0001048",
    branch:
      "Alkapuri Branch",
    status:
      "Secondary",
  },
];

/* ========================================
   COMPANY LOCATIONS
   ======================================== */

const locations = [
  {
    id: "LOC-001",
    name:
      "Vadodara Manufacturing Unit",
    type:
      "Factory",
    city:
      "Vadodara",
    state:
      "Gujarat",
    status:
      "Active",
    primary:
      true,
  },
  {
    id: "LOC-002",
    name:
      "Central Warehouse",
    type:
      "Warehouse",
    city:
      "Vadodara",
    state:
      "Gujarat",
    status:
      "Active",
    primary:
      false,
  },
  {
    id: "LOC-003",
    name:
      "Corporate Office",
    type:
      "Office",
    city:
      "Vadodara",
    state:
      "Gujarat",
    status:
      "Active",
    primary:
      false,
  },
];

/* ========================================
   DOCUMENT READINESS
   ======================================== */

const documentReadiness = [
  {
    id: "DOC-001",
    title:
      "Company Information Sheet",
    description:
      "General company identity, registration and communication details.",
    ready:
      true,
    category:
      "Company",
  },
  {
    id: "DOC-002",
    title:
      "Bank & Payment Details",
    description:
      "Primary account, IFSC, branch and beneficiary details.",
    ready:
      true,
    category:
      "Banking",
  },
  {
    id: "DOC-003",
    title:
      "GST & Tax Details",
    description:
      "GST, PAN and related tax identity information.",
    ready:
      true,
    category:
      "Tax",
  },
  {
    id: "DOC-004",
    title:
      "Registration Details",
    description:
      "Legal registration identifiers and business registrations.",
    ready:
      true,
    category:
      "Legal",
  },
];

/* ========================================
   PROFILE COMPLETENESS
   ======================================== */

const profileChecks = [
  {
    label:
      "Legal company details",
    completed:
      true,
  },
  {
    label:
      "GST & tax identity",
    completed:
      true,
  },
  {
    label:
      "Primary bank account",
    completed:
      true,
  },
  {
    label:
      "Registered address",
    completed:
      true,
  },
  {
    label:
      "Branch / unit records",
    completed:
      true,
  },
  {
    label:
      "Authorized signatory",
    completed:
      false,
  },
];

/* ========================================
   PAGE
   ======================================== */

function CompanyManagementOverviewPage() {
  const [
    selectedRegistration,
    setSelectedRegistration,
  ] = useState(null);

  const [
    selectedBank,
    setSelectedBank,
  ] = useState(null);

  const [
    selectedLocation,
    setSelectedLocation,
  ] = useState(null);

  const [
    showSharePreview,
    setShowSharePreview,
  ] = useState(false);

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");

  /* ========================================
     COMPUTED VALUES
     ======================================== */

  const verifiedRegistrations =
    registrationDetails.filter(
      (item) =>
        item.status ===
        "Verified"
    ).length;

  const activeLocations =
    locations.filter(
      (item) =>
        item.status ===
        "Active"
    ).length;

  const readyDocuments =
    documentReadiness.filter(
      (item) =>
        item.ready
    ).length;

  const profileCompletion =
    useMemo(() => {
      const completed =
        profileChecks.filter(
          (item) =>
            item.completed
        ).length;

      return Math.round(
        (completed /
          profileChecks.length) *
          100
      );
    }, []);

  /* ========================================
     TOAST
     ======================================== */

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

  /* ========================================
     COPY
     ======================================== */

  const copyValue =
    async (
      value,
      label
    ) => {
      try {
        await navigator.clipboard.writeText(
          value
        );

        showMessage(
          `${label} copied.`
        );
      } catch {
        showMessage(
          `${label}: ${value}`
        );
      }
    };

  return (
    <div className="company-management-overview-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="company-management-overview-header">
        <div>
          <p className="company-management-overview-eyebrow">
            Company Management
          </p>

          <h1>
            Company Overview
          </h1>

          <p>
            Review your organization’s
            legal identity, registration,
            banking, locations, profile
            completeness and document
            readiness from one central
            company-management dashboard.
          </p>
        </div>

        <div className="company-management-overview-header-card">
          <div className="company-management-overview-header-icon">
            <Building2
              size={18}
            />
          </div>

          <div>
            <span>
              Company Status
            </span>

            <strong>
              {
                companyProfile.status
              }
            </strong>

            <small>
              {
                companyProfile.financialYear
              }
            </small>
          </div>
        </div>
      </section>

      {/* ========================================
          COMPANY IDENTITY CARD
          ======================================== */}

      <section className="company-management-identity-card">
        <div className="company-management-identity-main">
          <div className="company-management-company-mark">
            {
              companyProfile.companyCode
            }
          </div>

          <div className="company-management-identity-content">
            <div className="company-management-identity-title">
              <h2>
                {
                  companyProfile.legalName
                }
              </h2>

              <span>
                <BadgeCheck
                  size={13}
                />

                Verified Company
              </span>
            </div>

            <p>
              {
                companyProfile.industry
              }
            </p>

            <div className="company-management-identity-meta">
              <span>
                <Building2
                  size={13}
                />

                {
                  companyProfile.businessType
                }
              </span>

              <span>
                <MapPin
                  size={13}
                />

                {
                  companyProfile.registeredOffice
                }
              </span>

              <span>
                <FileText
                  size={13}
                />

                FY{" "}
                {
                  companyProfile.financialYear
                }
              </span>
            </div>
          </div>
        </div>

        <div className="company-management-identity-actions">
          <button
            type="button"
            onClick={() =>
              setShowSharePreview(
                true
              )
            }
          >
            <FileText
              size={14}
            />

            Preview Company Details
          </button>

          <button
            type="button"
            className="primary"
            onClick={() =>
              showMessage(
                "Company profile ready for detailed editing."
              )
            }
          >
            Manage Profile
            <ChevronRight
              size={14}
            />
          </button>
        </div>
      </section>

      {/* ========================================
          KPI GRID
          ======================================== */}

      <section className="company-management-overview-kpi-grid">
        <KpiCard
          icon={
            <FileCheck2
              size={20}
            />
          }
          label="Verified Registrations"
          value={`${verifiedRegistrations}/${registrationDetails.length}`}
          detail="Legal & tax records"
          type="verified"
        />

        <KpiCard
          icon={
            <Landmark
              size={20}
            />
          }
          label="Bank Accounts"
          value={
            bankAccounts.length
          }
          detail="Payment accounts"
          type="bank"
        />

        <KpiCard
          icon={
            <MapPin
              size={20}
            />
          }
          label="Active Locations"
          value={
            activeLocations
          }
          detail="Units, office & warehouse"
          type="locations"
        />

        <KpiCard
          icon={
            <ReceiptText
              size={20}
            />
          }
          label="Share Documents"
          value={`${readyDocuments}/${documentReadiness.length}`}
          detail="Ready to generate"
          type="documents"
        />

        <KpiCard
          icon={
            <TrendingUp
              size={20}
            />
          }
          label="Profile Completion"
          value={`${profileCompletion}%`}
          detail="Company data readiness"
          type="completion"
        />
      </section>

      {/* ========================================
          PROFILE COMPLETENESS
          ======================================== */}

      <section className="company-management-overview-panel">
        <div className="company-management-overview-panel-header">
          <div>
            <h2>
              Company Profile Readiness
            </h2>

            <p>
              Track whether important
              company information is ready
              for operations, verification
              and external sharing.
            </p>
          </div>

          <span>
            {
              profileCompletion
            }
            % Complete
          </span>
        </div>

        <div className="company-management-profile-readiness">
          <div className="company-management-profile-progress-area">
            <div className="company-management-profile-progress-top">
              <div>
                <strong>
                  Overall Completion
                </strong>

                <span>
                  {
                    profileCompletion
                  }
                  %
                </span>
              </div>

              <small>
                {
                  profileChecks.filter(
                    (item) =>
                      item.completed
                  ).length
                }
                {" "}
                of{" "}
                {
                  profileChecks.length
                }
                {" "}
                areas complete
              </small>
            </div>

            <div className="company-management-profile-track">
              <span
                style={{
                  width: `${profileCompletion}%`,
                }}
              />
            </div>
          </div>

          <div className="company-management-profile-check-grid">
            {profileChecks.map(
              (item) => (
                <div
                  key={
                    item.label
                  }
                  className={`company-management-profile-check ${
                    item.completed
                      ? "completed"
                      : "pending"
                  }`}
                >
                  <div>
                    {item.completed ? (
                      <Check
                        size={14}
                      />
                    ) : (
                      <CircleAlert
                        size={14}
                      />
                    )}
                  </div>

                  <span>
                    {
                      item.label
                    }
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          REGISTRATION + BANKING
          ======================================== */}

      <section className="company-management-overview-double-grid">
        {/* ========================================
            REGISTRATIONS
            ======================================== */}

        <div className="company-management-overview-panel">
          <div className="company-management-overview-panel-header">
            <div>
              <h2>
                Registration & Tax
              </h2>

              <p>
                Core statutory and
                business identifiers.
              </p>
            </div>

            <span>
              {
                verifiedRegistrations
              }{" "}
              Verified
            </span>
          </div>

          <div className="company-management-registration-list">
            {registrationDetails.map(
              (item) => (
                <button
                  type="button"
                  key={
                    item.id
                  }
                  className="company-management-registration-item"
                  onClick={() =>
                    setSelectedRegistration(
                      item
                    )
                  }
                >
                  <div className="company-management-registration-icon">
                    <FileCheck2
                      size={16}
                    />
                  </div>

                  <div className="company-management-registration-main">
                    <div className="company-management-registration-title">
                      <strong>
                        {
                          item.label
                        }
                      </strong>

                      <span>
                        {
                          item.status
                        }
                      </span>
                    </div>

                    <p>
                      {
                        item.value
                      }
                    </p>

                    <small>
                      {
                        item.category
                      }
                    </small>
                  </div>

                  <ChevronRight
                    size={15}
                  />
                </button>
              )
            )}
          </div>
        </div>

        {/* ========================================
            BANKING
            ======================================== */}

        <div className="company-management-overview-panel">
          <div className="company-management-overview-panel-header">
            <div>
              <h2>
                Banking & Payments
              </h2>

              <p>
                Accounts available for
                receiving company
                payments.
              </p>
            </div>

            <span>
              {
                bankAccounts.length
              }{" "}
              Accounts
            </span>
          </div>

          <div className="company-management-bank-list">
            {bankAccounts.map(
              (bank) => (
                <button
                  type="button"
                  key={
                    bank.id
                  }
                  className="company-management-bank-item"
                  onClick={() =>
                    setSelectedBank(
                      bank
                    )
                  }
                >
                  <div className="company-management-bank-icon">
                    <Landmark
                      size={17}
                    />
                  </div>

                  <div className="company-management-bank-main">
                    <div className="company-management-bank-title">
                      <strong>
                        {
                          bank.bankName
                        }
                      </strong>

                      <span>
                        {
                          bank.status
                        }
                      </span>
                    </div>

                    <p>
                      ••••{" "}
                      {
                        bank.accountNumber.slice(
                          -4
                        )
                      }
                    </p>

                    <small>
                      {
                        bank.accountType
                      }
                      {" • "}
                      {
                        bank.branch
                      }
                    </small>
                  </div>

                  <ChevronRight
                    size={15}
                  />
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          LOCATIONS
          ======================================== */}

      <section className="company-management-overview-panel">
        <div className="company-management-overview-panel-header">
          <div>
            <h2>
              Company Locations
            </h2>

            <p>
              Current operational
              locations linked to the
              organization.
            </p>
          </div>

          <span>
            {
              locations.length
            }{" "}
            Locations
          </span>
        </div>

        <div className="company-management-location-grid">
          {locations.map(
            (location) => (
              <button
                type="button"
                key={
                  location.id
                }
                className="company-management-location-card"
                onClick={() =>
                  setSelectedLocation(
                    location
                  )
                }
              >
                <div className="company-management-location-card-top">
                  <div className="company-management-location-icon">
                    <MapPin
                      size={18}
                    />
                  </div>

                  <div className="company-management-location-badges">
                    {location.primary && (
                      <span className="primary">
                        Primary
                      </span>
                    )}

                    <span className="active">
                      {
                        location.status
                      }
                    </span>
                  </div>
                </div>

                <h3>
                  {
                    location.name
                  }
                </h3>

                <p>
                  {
                    location.type
                  }
                </p>

                <div className="company-management-location-footer">
                  <span>
                    {
                      location.city
                    }
                    ,{" "}
                    {
                      location.state
                    }
                  </span>

                  <ChevronRight
                    size={14}
                  />
                </div>
              </button>
            )
          )}
        </div>
      </section>

      {/* ========================================
          DOCUMENT SHARING READINESS
          ======================================== */}

      <section className="company-management-overview-panel">
        <div className="company-management-overview-panel-header">
          <div>
            <h2>
              Company Documents & Sharing
            </h2>

            <p>
              Information sets that can
              later be generated into
              standardized PDFs for
              customers, suppliers,
              auditors or verification.
            </p>
          </div>

          <button
            type="button"
            className="company-management-small-action"
            onClick={() =>
              setShowSharePreview(
                true
              )
            }
          >
            Preview
            <ChevronRight
              size={13}
            />
          </button>
        </div>

        <div className="company-management-document-grid">
          {documentReadiness.map(
            (document) => (
              <DocumentCard
                key={
                  document.id
                }
                item={
                  document
                }
              />
            )
          )}
        </div>
      </section>

      {/* ========================================
          MANAGEMENT INSIGHTS
          ======================================== */}

      <section className="company-management-insight-grid">
        <InsightCard
          icon={
            <ShieldCheck
              size={18}
            />
          }
          title="Registration Data Ready"
          detail="All currently listed statutory registrations are marked as verified."
          type="positive"
        />

        <InsightCard
          icon={
            <Banknote
              size={18}
            />
          }
          title="Payment Details Available"
          detail="Primary and secondary company bank accounts are available for payment sharing."
          type="positive"
        />

        <InsightCard
          icon={
            <CircleAlert
              size={18}
            />
          }
          title="Authorized Signatory Pending"
          detail="Authorized signatory details are still required to complete the company profile."
          type="attention"
        />

        <InsightCard
          icon={
            <Sparkles
              size={18}
            />
          }
          title="Document Sharing Ready"
          detail="Company, tax, bank and registration information can be combined into standardized shareable documents."
          type="information"
        />
      </section>

      {/* ========================================
          BACKEND NOTE
          ======================================== */}

      <section className="company-management-security-note">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Company Master Data
          </strong>

          <p>
            In the final ERP, these values
            should come from secured
            company master records in the
            backend. Sensitive bank and
            statutory data should only be
            visible to authorized roles
            and every edit should be
            audited.
          </p>
        </div>

        <span>
          Role Protected
        </span>
      </section>

      {/* ========================================
          REGISTRATION MODAL
          ======================================== */}

      {selectedRegistration && (
        <div
          className="company-management-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedRegistration(
                null
              );
            }
          }}
        >
          <div className="company-management-modal small">
            <ModalHeader
              eyebrow="REGISTRATION RECORD"
              title={
                selectedRegistration.label
              }
              subtitle={
                selectedRegistration.category
              }
              onClose={() =>
                setSelectedRegistration(
                  null
                )
              }
            />

            <div className="company-management-modal-body">
              <div className="company-management-detail-highlight">
                <FileCheck2
                  size={20}
                />

                <div>
                  <span>
                    {
                      selectedRegistration.label
                    }
                  </span>

                  <strong>
                    {
                      selectedRegistration.value
                    }
                  </strong>

                  <small>
                    {
                      selectedRegistration.status
                    }
                  </small>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    copyValue(
                      selectedRegistration.value,
                      selectedRegistration.label
                    )
                  }
                >
                  <Copy
                    size={14}
                  />

                  Copy
                </button>
              </div>

              <div className="company-management-detail-grid">
                <Detail
                  label="Record ID"
                  value={
                    selectedRegistration.id
                  }
                />

                <Detail
                  label="Category"
                  value={
                    selectedRegistration.category
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedRegistration.status
                  }
                />

                <Detail
                  label="Last Updated"
                  value={
                    selectedRegistration.updated
                  }
                />
              </div>
            </div>

            <ModalFooter
              onClose={() =>
                setSelectedRegistration(
                  null
                )
              }
            />
          </div>
        </div>
      )}

      {/* ========================================
          BANK MODAL
          ======================================== */}

      {selectedBank && (
        <div
          className="company-management-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedBank(
                null
              );
            }
          }}
        >
          <div className="company-management-modal">
            <ModalHeader
              eyebrow="BANK ACCOUNT"
              title={
                selectedBank.bankName
              }
              subtitle={
                selectedBank.status
              }
              onClose={() =>
                setSelectedBank(
                  null
                )
              }
            />

            <div className="company-management-modal-body">
              <div className="company-management-bank-profile">
                <div className="company-management-bank-profile-icon">
                  <CreditCard
                    size={21}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedBank.accountName
                    }
                  </h3>

                  <p>
                    {
                      selectedBank.accountType
                    }
                  </p>

                  <span>
                    {
                      selectedBank.status
                    }
                  </span>
                </div>
              </div>

              <div className="company-management-detail-grid">
                <CopyDetail
                  label="Account Number"
                  value={
                    selectedBank.accountNumber
                  }
                  onCopy={() =>
                    copyValue(
                      selectedBank.accountNumber,
                      "Account number"
                    )
                  }
                />

                <CopyDetail
                  label="IFSC Code"
                  value={
                    selectedBank.ifsc
                  }
                  onCopy={() =>
                    copyValue(
                      selectedBank.ifsc,
                      "IFSC code"
                    )
                  }
                />

                <Detail
                  label="Bank"
                  value={
                    selectedBank.bankName
                  }
                />

                <Detail
                  label="Branch"
                  value={
                    selectedBank.branch
                  }
                />

                <Detail
                  label="Account Type"
                  value={
                    selectedBank.accountType
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedBank.status
                  }
                />
              </div>
            </div>

            <ModalFooter
              onClose={() =>
                setSelectedBank(
                  null
                )
              }
            />
          </div>
        </div>
      )}

      {/* ========================================
          LOCATION MODAL
          ======================================== */}

      {selectedLocation && (
        <div
          className="company-management-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedLocation(
                null
              );
            }
          }}
        >
          <div className="company-management-modal small">
            <ModalHeader
              eyebrow="COMPANY LOCATION"
              title={
                selectedLocation.name
              }
              subtitle={
                selectedLocation.type
              }
              onClose={() =>
                setSelectedLocation(
                  null
                )
              }
            />

            <div className="company-management-modal-body">
              <div className="company-management-location-profile">
                <MapPin
                  size={21}
                />

                <div>
                  <strong>
                    {
                      selectedLocation.name
                    }
                  </strong>

                  <p>
                    {
                      selectedLocation.city
                    }
                    ,{" "}
                    {
                      selectedLocation.state
                    }
                  </p>
                </div>
              </div>

              <div className="company-management-detail-grid">
                <Detail
                  label="Location ID"
                  value={
                    selectedLocation.id
                  }
                />

                <Detail
                  label="Type"
                  value={
                    selectedLocation.type
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedLocation.status
                  }
                />

                <Detail
                  label="Primary"
                  value={
                    selectedLocation.primary
                      ? "Yes"
                      : "No"
                  }
                />
              </div>
            </div>

            <ModalFooter
              onClose={() =>
                setSelectedLocation(
                  null
                )
              }
            />
          </div>
        </div>
      )}

      {/* ========================================
          SHARE PREVIEW MODAL
          ======================================== */}

      {showSharePreview && (
        <div
          className="company-management-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setShowSharePreview(
                false
              );
            }
          }}
        >
          <div className="company-management-modal document-preview">
            <ModalHeader
              eyebrow="DOCUMENT PREVIEW"
              title="Company Information Sheet"
              subtitle="External sharing preview"
              onClose={() =>
                setShowSharePreview(
                  false
                )
              }
            />

            <div className="company-management-modal-body">
              <div className="company-management-document-preview">
                <div className="company-management-document-preview-header">
                  <div className="company-management-document-company-mark">
                    {
                      companyProfile.companyCode
                    }
                  </div>

                  <div>
                    <h2>
                      {
                        companyProfile.legalName
                      }
                    </h2>

                    <p>
                      {
                        companyProfile.industry
                      }
                    </p>
                  </div>
                </div>

                <div className="company-management-document-preview-section">
                  <h3>
                    Company Details
                  </h3>

                  <PreviewRow
                    label="Registered Office"
                    value={
                      companyProfile.registeredOffice
                    }
                  />

                  <PreviewRow
                    label="Primary Plant"
                    value={
                      companyProfile.primaryPlant
                    }
                  />

                  <PreviewRow
                    label="Email"
                    value={
                      companyProfile.primaryEmail
                    }
                  />

                  <PreviewRow
                    label="Phone"
                    value={
                      companyProfile.primaryPhone
                    }
                  />
                </div>

                <div className="company-management-document-preview-section">
                  <h3>
                    Tax & Registration
                  </h3>

                  {registrationDetails
                    .slice(
                      0,
                      3
                    )
                    .map(
                      (item) => (
                        <PreviewRow
                          key={
                            item.id
                          }
                          label={
                            item.label
                          }
                          value={
                            item.value
                          }
                        />
                      )
                    )}
                </div>

                <div className="company-management-document-preview-section">
                  <h3>
                    Bank Details
                  </h3>

                  <PreviewRow
                    label="Bank Name"
                    value={
                      bankAccounts[0]
                        .bankName
                    }
                  />

                  <PreviewRow
                    label="Account Name"
                    value={
                      bankAccounts[0]
                        .accountName
                    }
                  />

                  <PreviewRow
                    label="Account Number"
                    value={
                      bankAccounts[0]
                        .accountNumber
                    }
                  />

                  <PreviewRow
                    label="IFSC"
                    value={
                      bankAccounts[0]
                        .ifsc
                    }
                  />
                </div>

                <div className="company-management-document-preview-footer">
                  <ShieldCheck
                    size={15}
                  />

                  <span>
                    Information generated
                    from company master
                    data.
                  </span>
                </div>
              </div>
            </div>

            <div className="company-management-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setShowSharePreview(
                    false
                  )
                }
              >
                Close
              </button>

              <button
                type="button"
                className="primary"
                onClick={() =>
                  showMessage(
                    "PDF generation will be connected in Company Profile & Details."
                  )
                }
              >
                <FileText
                  size={14}
                />

                Generate PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="company-management-toast">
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
   KPI CARD
   ======================================== */

function KpiCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`company-management-kpi-card ${type}`}
    >
      <div className="company-management-kpi-icon">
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

/* ========================================
   DOCUMENT CARD
   ======================================== */

function DocumentCard({
  item,
}) {
  return (
    <div className="company-management-document-card">
      <div className="company-management-document-icon">
        <FileText
          size={18}
        />
      </div>

      <div>
        <div className="company-management-document-title">
          <strong>
            {
              item.title
            }
          </strong>

          <span>
            {
              item.ready
                ? "Ready"
                : "Incomplete"
            }
          </span>
        </div>

        <p>
          {
            item.description
          }
        </p>

        <small>
          {
            item.category
          }
        </small>
      </div>
    </div>
  );
}

/* ========================================
   INSIGHT CARD
   ======================================== */

function InsightCard({
  icon,
  title,
  detail,
  type,
}) {
  return (
    <div
      className={`company-management-insight-card ${type}`}
    >
      <div className="company-management-insight-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {detail}
        </p>
      </div>
    </div>
  );
}

/* ========================================
   MODAL HEADER
   ======================================== */

function ModalHeader({
  eyebrow,
  title,
  subtitle,
  onClose,
}) {
  return (
    <div className="company-management-modal-header">
      <div>
        <p>
          {eyebrow}
        </p>

        <h2>
          {title}
        </h2>

        <span>
          {subtitle}
        </span>
      </div>

      <button
        type="button"
        onClick={
          onClose
        }
      >
        <X size={18} />
      </button>
    </div>
  );
}

/* ========================================
   MODAL FOOTER
   ======================================== */

function ModalFooter({
  onClose,
}) {
  return (
    <div className="company-management-modal-footer">
      <button
        type="button"
        onClick={
          onClose
        }
      >
        Close
      </button>
    </div>
  );
}

/* ========================================
   DETAIL
   ======================================== */

function Detail({
  label,
  value,
}) {
  return (
    <div className="company-management-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

/* ========================================
   COPY DETAIL
   ======================================== */

function CopyDetail({
  label,
  value,
  onCopy,
}) {
  return (
    <div className="company-management-detail copy">
      <div>
        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>
      </div>

      <button
        type="button"
        onClick={
          onCopy
        }
      >
        <Copy
          size={13}
        />
      </button>
    </div>
  );
}

/* ========================================
   PREVIEW ROW
   ======================================== */

function PreviewRow({
  label,
  value,
}) {
  return (
    <div className="company-management-preview-row">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default CompanyManagementOverviewPage;