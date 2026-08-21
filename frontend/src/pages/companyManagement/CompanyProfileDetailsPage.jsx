import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  BadgeCheck,
  BadgeIndianRupee,
  Building2,
  Check,
  ChevronDown,
  CircleAlert,
  Copy,
  Download,
  Edit3,
  Factory,
  FileCheck2,
  FilePlus2,
  FileText,
  Globe2,
  Hash,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Plus,
  ReceiptIndianRupee,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
  WalletCards,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/companyManagement/CompanyProfileDetailsPage.css";

import {
  useCompanyManagement,
} from "../../context/CompanyManagementContext";

/* ========================================
   FRONTEND PAGE DEFAULTS
   ======================================== */

const defaultCompanyData = {
  legalName:
    "CPPL Industries Private Limited",

  displayName:
    "CPPL Industries",

  companyCode:
    "CPPL",

  businessType:
    "Manufacturing",

  industry:
    "Engineering Plastics & Polymer Manufacturing",

  constitution:
    "Private Limited Company",

  incorporationDate:
    "2018-04-01",

  website:
    "www.cpplindustries.com",

  primaryEmail:
    "info@cpplindustries.com",

  primaryPhone:
    "+91 98765 43210",

  alternatePhone:
    "",

  companyDescription:
    "Manufacturer and supplier of engineering plastic rods, sheets and industrial polymer products.",

  gstin:
    "24ABCDE1234F1Z5",

  pan:
    "ABCDE1234F",

  cin:
    "U25209GJ2018PTC000001",

  tan:
    "",

  udyamNumber:
    "",

  iecNumber:
    "",

  msmeRegistered:
    true,

  gstRegistered:
    true,

  gstRegistrationType:
    "Regular",

  defaultGST:
    "18",

  registeredAddress: {
    addressLine1:
      "Plot No. 101, Industrial Estate",

    addressLine2:
      "GIDC Industrial Area",

    city:
      "Vadodara",

    district:
      "Vadodara",

    state:
      "Gujarat",

    country:
      "India",

    postalCode:
      "390010",
  },

  communicationAddress: {
    sameAsRegistered:
      true,

    addressLine1:
      "Plot No. 101, Industrial Estate",

    addressLine2:
      "GIDC Industrial Area",

    city:
      "Vadodara",

    district:
      "Vadodara",

    state:
      "Gujarat",

    country:
      "India",

    postalCode:
      "390010",
  },

  authorizedPerson: {
    name:
      "Company Administrator",

    designation:
      "Administrator",

    email:
      "admin@cpplindustries.com",

    phone:
      "+91 98765 43210",
  },

  accountsContact: {
    name:
      "Accounts Department",

    designation:
      "Accounts",

    email:
      "accounts@cpplindustries.com",

    phone:
      "+91 98765 43211",
  },

  salesContact: {
    name:
      "Sales Department",

    designation:
      "Sales",

    email:
      "sales@cpplindustries.com",

    phone:
      "+91 98765 43212",
  },

  bank: {
    accountHolderName:
      "CPPL Industries Private Limited",

    bankName:
      "HDFC Bank",

    branch:
      "Vadodara",

    accountNumber:
      "XXXXXXXX1234",

    ifscCode:
      "HDFC0000001",

    accountType:
      "Current Account",

    swiftCode:
      "",

    upiId:
      "",

    paymentInstructions:
      "Please mention invoice number while making payment.",
  },

  operations: {
    financialYearStart:
      "April",

    financialYearEnd:
      "March",

    baseCurrency:
      "INR",

    timezone:
      "Asia/Kolkata",

    dateFormat:
      "DD/MM/YYYY",

    quantityUnit:
      "KG",

    lengthUnit:
      "MM",

    totalMachines:
      "17",

    primaryWarehouse:
      "Main Finished Goods Warehouse",

    productionApprovalRequired:
      true,

    qualityCheckRequired:
      true,

    lowStockAlerts:
      true,

    allowNegativeStock:
      false,
  },

  numbering: {
    salesOrderPrefix:
      "SO",

    quotationPrefix:
      "QT",

    invoicePrefix:
      "INV",

    purchaseOrderPrefix:
      "PO",

    grnPrefix:
      "GRN",

    productionOrderPrefix:
      "PROD",
  },

  sharing: {
    includeGST:
      true,

    includePAN:
      true,

    includeCIN:
      true,

    includeBankDetails:
      true,

    includeRegisteredAddress:
      true,

    includeContactDetails:
      true,

    includeWebsite:
      true,

    includeAuthorizedPerson:
      false,

    footerNote:
      "This document is generated from the company's ERP master information.",
  },
};

const defaultLocations = [
  {
    id:
      "LOC-001",

    name:
      "Main Manufacturing Unit",

    type:
      "Manufacturing Unit",

    code:
      "UNIT-01",

    address:
      "GIDC Industrial Area, Vadodara, Gujarat",

    contact:
      "+91 98765 43210",

    manager:
      "Plant Manager",

    status:
      "Active",

    primary:
      true,
  },

  {
    id:
      "LOC-002",

    name:
      "Finished Goods Warehouse",

    type:
      "Warehouse",

    code:
      "WH-01",

    address:
      "Vadodara, Gujarat",

    contact:
      "+91 98765 43220",

    manager:
      "Warehouse Manager",

    status:
      "Active",

    primary:
      false,
  },
];

const defaultDocuments = [
  {
    id:
      "DOC-001",

    name:
      "GST Registration Certificate",

    type:
      "GST Certificate",

    fileName:
      "gst-certificate.pdf",

    status:
      "Verified",

    uploadedOn:
      "18 Aug 2026",
  },

  {
    id:
      "DOC-002",

    name:
      "PAN Card",

    type:
      "PAN",

    fileName:
      "company-pan.pdf",

    status:
      "Verified",

    uploadedOn:
      "18 Aug 2026",
  },

  {
    id:
      "DOC-003",

    name:
      "Bank Verification Document",

    type:
      "Bank Proof",

    fileName:
      "bank-proof.pdf",

    status:
      "Available",

    uploadedOn:
      "18 Aug 2026",
  },
];

/* ========================================
   CLONE HELPER
   ======================================== */

function cloneData(value) {
  return JSON.parse(
    JSON.stringify(
      value
    )
  );
}

/* ========================================
   CONTEXT -> PAGE DATA
   ======================================== */

function contextToPageData(
  source
) {
  return {
    legalName:
      source?.identity
        ?.legalName ??
      defaultCompanyData
        .legalName,

    displayName:
      source?.identity
        ?.displayName ??
      defaultCompanyData
        .displayName,

    companyCode:
      source?.identity
        ?.companyCode ??
      defaultCompanyData
        .companyCode,

    businessType:
      source?.identity
        ?.businessType ??
      defaultCompanyData
        .businessType,

    industry:
      source?.identity
        ?.industry ??
      defaultCompanyData
        .industry,

    constitution:
      source?.identity
        ?.constitution ??
      defaultCompanyData
        .constitution,

    incorporationDate:
      source?.identity
        ?.incorporationDate ??
      defaultCompanyData
        .incorporationDate,

    website:
      source?.identity
        ?.website ??
      "",

    primaryEmail:
      source?.identity
        ?.primaryEmail ??
      "",

    primaryPhone:
      source?.identity
        ?.primaryPhone ??
      "",

    alternatePhone:
      source?.identity
        ?.alternatePhone ??
      "",

    companyDescription:
      source?.identity
        ?.description ??
      "",

    gstin:
      source?.legal?.gstin ??
      "",

    pan:
      source?.legal?.pan ??
      "",

    cin:
      source?.legal?.cin ??
      "",

    tan:
      source?.legal?.tan ??
      "",

    udyamNumber:
      source?.legal
        ?.udyamNumber ??
      "",

    iecNumber:
      source?.legal
        ?.iecNumber ??
      "",

    msmeRegistered:
      source?.legal
        ?.msmeRegistered ??
      false,

    gstRegistered:
      source?.legal
        ?.gstRegistered ??
      false,

    gstRegistrationType:
      source?.legal
        ?.gstRegistrationType ??
      "Regular",

    defaultGST:
      source?.legal
        ?.defaultGST ??
      "18",

    registeredAddress: {
      ...defaultCompanyData
        .registeredAddress,

      ...(source
        ?.registeredAddress ||
        {}),
    },

    communicationAddress: {
      ...defaultCompanyData
        .communicationAddress,

      ...(source
        ?.communicationAddress ||
        {}),
    },

    authorizedPerson: {
      ...defaultCompanyData
        .authorizedPerson,

      ...(source?.contacts
        ?.authorizedPerson ||
        {}),
    },

    accountsContact: {
      ...defaultCompanyData
        .accountsContact,

      ...(source?.contacts
        ?.accounts ||
        {}),
    },

    salesContact: {
      ...defaultCompanyData
        .salesContact,

      ...(source?.contacts
        ?.sales ||
        {}),
    },

    bank: {
      ...defaultCompanyData.bank,

      ...(source?.bank ||
        {}),
    },

    operations: {
      ...defaultCompanyData
        .operations,

      ...(source
        ?.operations ||
        {}),
    },

    numbering: {
      ...defaultCompanyData
        .numbering,

      ...(source
        ?.numbering ||
        {}),
    },

    sharing: {
      ...defaultCompanyData
        .sharing,

      ...(source
        ?.sharing ||
        {}),
    },
  };
}

/* ========================================
   PAGE -> CONTEXT DATA
   ======================================== */

function pageToContextData(
  source
) {
  return {
    identity: {
      legalName:
        source.legalName,

      displayName:
        source.displayName,

      companyCode:
        source.companyCode,

      businessType:
        source.businessType,

      industry:
        source.industry,

      constitution:
        source.constitution,

      incorporationDate:
        source.incorporationDate,

      website:
        source.website,

      primaryEmail:
        source.primaryEmail,

      primaryPhone:
        source.primaryPhone,

      alternatePhone:
        source.alternatePhone,

      description:
        source.companyDescription,
    },

    legal: {
      gstin:
        source.gstin,

      pan:
        source.pan,

      cin:
        source.cin,

      tan:
        source.tan,

      udyamNumber:
        source.udyamNumber,

      iecNumber:
        source.iecNumber,

      msmeRegistered:
        source.msmeRegistered,

      gstRegistered:
        source.gstRegistered,

      gstRegistrationType:
        source.gstRegistrationType,

      defaultGST:
        source.defaultGST,
    },

    registeredAddress: {
      ...source
        .registeredAddress,
    },

    communicationAddress: {
      ...source
        .communicationAddress,
    },

    contacts: {
      authorizedPerson: {
        ...source
          .authorizedPerson,
      },

      accounts: {
        ...source
          .accountsContact,

        designation:
          source
            .accountsContact
            .designation ||
          "Accounts",
      },

      sales: {
        ...source
          .salesContact,

        designation:
          source
            .salesContact
            .designation ||
          "Sales",
      },
    },

    bank: {
      ...source.bank,
    },

    operations: {
      ...source.operations,
    },

    numbering: {
      ...source.numbering,
    },

    sharing: {
      ...source.sharing,
    },
  };
}

/* ========================================
   PAGE
   ======================================== */

function CompanyProfileDetailsPage() {
  const {
    company,

    locations:
      sharedLocations,

    documents:
      sharedDocuments,

    replaceCompanyData,

    replaceLocations,

    replaceDocuments,
  } =
    useCompanyManagement();

  /* ========================================
     WORKING COMPANY DATA
     ======================================== */

  const [
    companyData,
    setCompanyData,
  ] = useState(() =>
    contextToPageData(
      company
    )
  );

  const [
    savedData,
    setSavedData,
  ] = useState(() =>
    contextToPageData(
      company
    )
  );

  const [
    locations,
    setLocations,
  ] = useState(() =>
    cloneData(
      sharedLocations
    )
  );

  const [
    documents,
    setDocuments,
  ] = useState(() =>
    cloneData(
      sharedDocuments
    )
  );

  const [
    editMode,
    setEditMode,
  ] = useState(
    false
  );

  const [
    activeSection,
    setActiveSection,
  ] = useState(
    "identity"
  );

  const [
    showToast,
    setShowToast,
  ] = useState(
    false
  );

  const [
    toastMessage,
    setToastMessage,
  ] = useState(
    ""
  );

  const [
    showLocationModal,
    setShowLocationModal,
  ] = useState(
    false
  );

  const [
    editingLocation,
    setEditingLocation,
  ] = useState(
    null
  );

  const [
    locationForm,
    setLocationForm,
  ] = useState({
    name: "",
    type:
      "Manufacturing Unit",
    code: "",
    address: "",
    contact: "",
    manager: "",
    status:
      "Active",
    primary:
      false,
  });

  const fileInputRef =
    useRef(null);

  /* ========================================
     SYNC SHARED MASTER DATA
     ======================================== */

  useEffect(() => {
    if (editMode) {
      return;
    }

    const nextCompanyData =
      contextToPageData(
        company
      );

    setCompanyData(
      cloneData(
        nextCompanyData
      )
    );

    setSavedData(
      cloneData(
        nextCompanyData
      )
    );

    setLocations(
      cloneData(
        sharedLocations
      )
    );

    setDocuments(
      cloneData(
        sharedDocuments
      )
    );
  }, [
    company,
    sharedLocations,
    sharedDocuments,
    editMode,
  ]);

  /* ========================================
     CHANGE STATUS
     ======================================== */

  const hasChanges =
    useMemo(
      () =>
        JSON.stringify(
          companyData
        ) !==
          JSON.stringify(
            savedData
          ) ||
        JSON.stringify(
          locations
        ) !==
          JSON.stringify(
            sharedLocations
          ) ||
        JSON.stringify(
          documents
        ) !==
          JSON.stringify(
            sharedDocuments
          ),
      [
        companyData,
        savedData,
        locations,
        sharedLocations,
        documents,
        sharedDocuments,
      ]
    );

  /* ========================================
     PROFILE COMPLETION
     ======================================== */

  const profileCompletion =
    useMemo(() => {
      const requiredValues = [
        companyData.legalName,
        companyData.displayName,
        companyData.companyCode,
        companyData.primaryEmail,
        companyData.primaryPhone,
        companyData.gstin,
        companyData.pan,
        companyData
          .registeredAddress
          .addressLine1,
        companyData
          .registeredAddress
          .city,
        companyData
          .registeredAddress
          .state,
        companyData
          .registeredAddress
          .postalCode,
        companyData.bank
          .bankName,
        companyData.bank
          .accountNumber,
        companyData.bank
          .ifscCode,
      ];

      const completed =
        requiredValues.filter(
          (value) =>
            String(
              value || ""
            ).trim()
        ).length;

      return Math.round(
        (completed /
          requiredValues.length) *
          100
      );
    }, [
      companyData,
    ]);

  /* ========================================
     MESSAGE
     ======================================== */

  const showMessage = (
    message
  ) => {
    setToastMessage(
      message
    );

    setShowToast(
      true
    );

    window.setTimeout(
      () => {
        setShowToast(
          false
        );
      },
      2200
    );
  };

  /* ========================================
     UPDATE COMPANY FIELD
     ======================================== */

  const updateField = (
    field,
    value
  ) => {
    setCompanyData(
      (current) => ({
        ...current,

        [field]:
          value,
      })
    );
  };

  /* ========================================
     UPDATE NESTED FIELD
     ======================================== */

  const updateNestedField = (
    section,
    field,
    value
  ) => {
    setCompanyData(
      (current) => ({
        ...current,

        [section]: {
          ...current[
            section
          ],

          [field]:
            value,
        },
      })
    );
  };

  /* ========================================
     REGISTERED ADDRESS
     ======================================== */

  const updateRegisteredAddress = (
    field,
    value
  ) => {
    setCompanyData(
      (current) => {
        const next = {
          ...current,

          registeredAddress: {
            ...current
              .registeredAddress,

            [field]:
              value,
          },
        };

        if (
          current
            .communicationAddress
            .sameAsRegistered
        ) {
          next.communicationAddress =
            {
              ...current
                .communicationAddress,

              [field]:
                value,
            };
        }

        return next;
      }
    );
  };

  /* ========================================
     COMMUNICATION ADDRESS SYNC
     ======================================== */

  const toggleSameAddress = (
    value
  ) => {
    setCompanyData(
      (current) => ({
        ...current,

        communicationAddress:
          value
            ? {
                ...current
                  .registeredAddress,

                sameAsRegistered:
                  true,
              }
            : {
                ...current
                  .communicationAddress,

                sameAsRegistered:
                  false,
              },
      })
    );
  };

  /* ========================================
     SAVE
     ======================================== */

  const saveCompanyData =
    () => {
      const companyForContext =
        pageToContextData(
          companyData
        );

      replaceCompanyData(
        companyForContext
      );

      replaceLocations(
        cloneData(
          locations
        )
      );

      replaceDocuments(
        cloneData(
          documents
        )
      );

      setSavedData(
        cloneData(
          companyData
        )
      );

      setEditMode(
        false
      );

      showMessage(
        "Company information saved successfully."
      );
    };

  /* ========================================
     CANCEL
     ======================================== */

  const cancelEditing =
    () => {
      const latestCompany =
        contextToPageData(
          company
        );

      setCompanyData(
        cloneData(
          latestCompany
        )
      );

      setSavedData(
        cloneData(
          latestCompany
        )
      );

      setLocations(
        cloneData(
          sharedLocations
        )
      );

      setDocuments(
        cloneData(
          sharedDocuments
        )
      );

      setEditMode(
        false
      );

      showMessage(
        "Unsaved company changes discarded."
      );
    };

  /* ========================================
     RESTORE DEMO DATA
     ======================================== */

  const restoreDefaults =
    () => {
      setCompanyData(
        cloneData(
          defaultCompanyData
        )
      );

      setLocations(
        cloneData(
          defaultLocations
        )
      );

      setDocuments(
        cloneData(
          defaultDocuments
        )
      );

      setEditMode(
        true
      );

      showMessage(
        "Default demo data restored. Save to keep changes."
      );
    };

  /* ========================================
     COPY
     ======================================== */

  const copyValue = async (
    value,
    label
  ) => {
    if (!value) {
      showMessage(
        `${label} is empty.`
      );

      return;
    }

    try {
      await navigator
        .clipboard
        .writeText(
          value
        );

      showMessage(
        `${label} copied.`
      );
    } catch {
      showMessage(
        "Unable to copy value."
      );
    }
  };

  /* ========================================
     LOCATION MODAL
     ======================================== */

  const openNewLocation =
    () => {
      setEditingLocation(
        null
      );

      setLocationForm({
        name: "",
        type:
          "Manufacturing Unit",
        code: "",
        address: "",
        contact: "",
        manager: "",
        status:
          "Active",
        primary:
          false,
      });

      setShowLocationModal(
        true
      );
    };

  const openEditLocation = (
    location
  ) => {
    setEditingLocation(
      location
    );

    setLocationForm({
      name:
        location.name,

      type:
        location.type,

      code:
        location.code,

      address:
        location.address,

      contact:
        location.contact,

      manager:
        location.manager,

      status:
        location.status,

      primary:
        location.primary,
    });

    setShowLocationModal(
      true
    );
  };

  /* ========================================
     SAVE LOCATION
     ======================================== */

  const saveLocation =
    () => {
      if (
        !locationForm.name.trim() ||
        !locationForm.code.trim()
      ) {
        showMessage(
          "Location name and code are required."
        );

        return;
      }

      setLocations(
        (current) => {
          let nextLocations =
            cloneData(
              current
            );

          if (
            locationForm.primary
          ) {
            nextLocations =
              nextLocations.map(
                (item) => ({
                  ...item,

                  primary:
                    false,
                })
              );
          }

          if (
            editingLocation
          ) {
            return nextLocations.map(
              (item) =>
                item.id ===
                editingLocation.id
                  ? {
                      ...item,

                      ...locationForm,
                    }
                  : item
            );
          }

          return [
            ...nextLocations,

            {
              id: `LOC-${Date.now()}`,

              ...locationForm,
            },
          ];
        }
      );

      setShowLocationModal(
        false
      );

      setEditingLocation(
        null
      );

      showMessage(
        editingLocation
          ? "Location updated."
          : "Location added."
      );
    };

  /* ========================================
     REMOVE LOCATION
     ======================================== */

  const removeLocation = (
    id
  ) => {
    setLocations(
      (current) =>
        current.filter(
          (item) =>
            item.id !== id
        )
    );

    showMessage(
      "Location removed. Save changes to confirm."
    );
  };

  /* ========================================
     DOCUMENT UPLOAD
     ======================================== */

  const triggerFileUpload =
    () => {
      fileInputRef.current?.click();
    };

  const handleDocumentUpload = (
    event
  ) => {
    const files =
      Array.from(
        event.target.files ||
          []
      );

    if (
      files.length ===
      0
    ) {
      return;
    }

    const newDocuments =
      files.map(
        (
          file,
          index
        ) => ({
          id:
            `DOC-${Date.now()}-${index}`,

          name:
            file.name.replace(
              /\.[^/.]+$/,
              ""
            ),

          type:
            "Company Document",

          fileName:
            file.name,

          status:
            "Uploaded",

          uploadedOn:
            new Date()
              .toLocaleDateString(
                "en-IN",
                {
                  day:
                    "2-digit",

                  month:
                    "short",

                  year:
                    "numeric",
                }
              ),
        })
      );

    setDocuments(
      (current) => [
        ...current,

        ...newDocuments,
      ]
    );

    event.target.value =
      "";

    showMessage(
      `${files.length} document${
        files.length > 1
          ? "s"
          : ""
      } added. Save changes to confirm.`
    );
  };

  /* ========================================
     REMOVE DOCUMENT
     ======================================== */

  const removeDocument = (
    id
  ) => {
    setDocuments(
      (current) =>
        current.filter(
          (item) =>
            item.id !== id
        )
    );

    showMessage(
      "Document removed. Save changes to confirm."
    );
  };

  /* ========================================
     PDF
     ======================================== */

  const generateCompanyPDF =
    () => {
      showMessage(
        "Company PDF interface is ready. Final PDF generation will connect to the PDF/backend service."
      );
    };

  /* ========================================
     SECTION NAVIGATION
     ======================================== */

  const sections = [
    {
      id:
        "identity",

      label:
        "Company Identity",
    },

    {
      id:
        "legal",

      label:
        "Legal & Tax",
    },

    {
      id:
        "address",

      label:
        "Addresses",
    },

    {
      id:
        "contacts",

      label:
        "Contacts",
    },

    {
      id:
        "bank",

      label:
        "Bank & Payment",
    },

    {
      id:
        "locations",

      label:
        "Branches & Units",
    },

    {
      id:
        "documents",

      label:
        "Documents",
    },

    {
      id:
        "operations",

      label:
        "ERP Defaults",
    },

    {
      id:
        "sharing",

      label:
        "PDF & Sharing",
    },
  ];

  return (
    <div className="company-profile-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="company-profile-header">
        <div>
          <p className="company-profile-eyebrow">
            Company Management
          </p>

          <h1>
            Company Profile & Master Data
          </h1>

          <p>
            Create, review and maintain
            the company information used
            throughout the ERP,
            commercial documents,
            reports, branches, company
            verification and shareable
            business-information PDFs.
          </p>
        </div>

        <div className="company-profile-header-actions">
          {editMode ? (
            <>
              <button
                type="button"
                className="company-profile-secondary-button"
                onClick={
                  cancelEditing
                }
              >
                <X
                  size={14}
                />

                Cancel
              </button>

              <button
                type="button"
                className="company-profile-primary-button"
                onClick={
                  saveCompanyData
                }
              >
                <Save
                  size={14}
                />

                Save Changes
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="company-profile-secondary-button"
                onClick={
                  generateCompanyPDF
                }
              >
                <Download
                  size={14}
                />

                Company Details PDF
              </button>

              <button
                type="button"
                className="company-profile-primary-button"
                onClick={() =>
                  setEditMode(
                    true
                  )
                }
              >
                <Edit3
                  size={14}
                />

                Edit Company Details
              </button>
            </>
          )}
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="company-profile-summary-grid">
        <SummaryCard
          icon={
            <Building2
              size={20}
            />
          }
          label="Company"
          value={
            companyData.displayName ||
            "Not configured"
          }
          detail={
            companyData.companyCode
          }
          type="company"
        />

        <SummaryCard
          icon={
            <ReceiptIndianRupee
              size={20}
            />
          }
          label="GST Registration"
          value={
            companyData.gstRegistered
              ? "Active"
              : "Not Registered"
          }
          detail={
            companyData.gstin ||
            "GSTIN not entered"
          }
          type="tax"
        />

        <SummaryCard
          icon={
            <Landmark
              size={20}
            />
          }
          label="Banking"
          value={
            companyData.bank
              .bankName ||
            "Not configured"
          }
          detail={
            companyData.bank
              .ifscCode ||
            "IFSC not entered"
          }
          type="bank"
        />

        <SummaryCard
          icon={
            <BadgeCheck
              size={20}
            />
          }
          label="Profile Completion"
          value={`${profileCompletion}%`}
          detail="Master-data readiness"
          type="profile"
        />
      </section>

      {/* ========================================
          MANAGEMENT BAR
          ======================================== */}

      <section className="company-profile-management-bar">
        <div>
          <div className="company-profile-management-icon">
            <ShieldCheck
              size={18}
            />
          </div>

          <div>
            <strong>
              Company Master
              Information
            </strong>

            <span>
              Saved information is now
              connected to the shared
              Company Management data
              source used by the ERP
              frontend.
            </span>
          </div>
        </div>

        <div>
          <span
            className={`company-profile-mode-badge ${
              editMode
                ? "editing"
                : "viewing"
            }`}
          >
            {editMode
              ? "Edit Mode"
              : "View Mode"}
          </span>

          <button
            type="button"
            onClick={
              restoreDefaults
            }
          >
            <RotateCcw
              size={13}
            />

            Restore Demo Data
          </button>
        </div>
      </section>

      {/* ========================================
          SECTION NAVIGATION
          ======================================== */}

      <section className="company-profile-section-nav">
        {sections.map(
          (section) => (
            <button
              type="button"
              key={
                section.id
              }
              className={
                activeSection ===
                section.id
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveSection(
                  section.id
                );

                document
                  .getElementById(
                    `company-section-${section.id}`
                  )
                  ?.scrollIntoView({
                    behavior:
                      "smooth",

                    block:
                      "start",
                  });
              }}
            >
              {
                section.label
              }
            </button>
          )
        )}
      </section>

      {/* ========================================
          COMPANY IDENTITY
          ======================================== */}

      <CompanyPanel
        id="company-section-identity"
        icon={
          <Building2
            size={18}
          />
        }
        title="Company Identity"
        description="Core legal, business and public-facing company information."
      >
        <div className="company-profile-form-grid">
          <Field
            label="Legal Company Name"
            value={
              companyData.legalName
            }
            disabled={
              !editMode
            }
            required
            onChange={(
              value
            ) =>
              updateField(
                "legalName",
                value
              )
            }
          />

          <Field
            label="Display / Trade Name"
            value={
              companyData.displayName
            }
            disabled={
              !editMode
            }
            required
            onChange={(
              value
            ) =>
              updateField(
                "displayName",
                value
              )
            }
          />

          <Field
            label="Company Code"
            value={
              companyData.companyCode
            }
            disabled={
              !editMode
            }
            required
            onChange={(
              value
            ) =>
              updateField(
                "companyCode",
                value.toUpperCase()
              )
            }
          />

          <SelectField
            label="Business Type"
            value={
              companyData.businessType
            }
            disabled={
              !editMode
            }
            options={[
              "Manufacturing",
              "Trading",
              "Manufacturing & Trading",
              "Services",
              "Distribution",
              "Other",
            ]}
            onChange={(
              value
            ) =>
              updateField(
                "businessType",
                value
              )
            }
          />

          <Field
            label="Industry"
            value={
              companyData.industry
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "industry",
                value
              )
            }
          />

          <SelectField
            label="Business Constitution"
            value={
              companyData.constitution
            }
            disabled={
              !editMode
            }
            options={[
              "Private Limited Company",
              "Public Limited Company",
              "Partnership",
              "LLP",
              "Proprietorship",
              "Other",
            ]}
            onChange={(
              value
            ) =>
              updateField(
                "constitution",
                value
              )
            }
          />

          <Field
            label="Incorporation Date"
            type="date"
            value={
              companyData.incorporationDate
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "incorporationDate",
                value
              )
            }
          />

          <Field
            label="Website"
            value={
              companyData.website
            }
            disabled={
              !editMode
            }
            icon={
              <Globe2
                size={14}
              />
            }
            onChange={(
              value
            ) =>
              updateField(
                "website",
                value
              )
            }
          />

          <Field
            label="Primary Email"
            type="email"
            value={
              companyData.primaryEmail
            }
            disabled={
              !editMode
            }
            icon={
              <Mail
                size={14}
              />
            }
            required
            onChange={(
              value
            ) =>
              updateField(
                "primaryEmail",
                value
              )
            }
          />

          <Field
            label="Primary Phone"
            value={
              companyData.primaryPhone
            }
            disabled={
              !editMode
            }
            icon={
              <Phone
                size={14}
              />
            }
            required
            onChange={(
              value
            ) =>
              updateField(
                "primaryPhone",
                value
              )
            }
          />

          <Field
            label="Alternate Phone"
            value={
              companyData.alternatePhone
            }
            disabled={
              !editMode
            }
            icon={
              <Phone
                size={14}
              />
            }
            onChange={(
              value
            ) =>
              updateField(
                "alternatePhone",
                value
              )
            }
          />

          <TextAreaField
            label="Company Description"
            value={
              companyData.companyDescription
            }
            disabled={
              !editMode
            }
            full
            onChange={(
              value
            ) =>
              updateField(
                "companyDescription",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          LEGAL & TAX
          ======================================== */}

      <CompanyPanel
        id="company-section-legal"
        icon={
          <ReceiptIndianRupee
            size={18}
          />
        }
        title="Legal, Registration & Tax Information"
        description="Government, tax and corporate registration information used in invoices, verification and compliance records."
      >
        <div className="company-profile-form-grid">
          <CopyField
            label="GSTIN"
            value={
              companyData.gstin
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "gstin",
                value.toUpperCase()
              )
            }
            onCopy={() =>
              copyValue(
                companyData.gstin,
                "GSTIN"
              )
            }
          />

          <CopyField
            label="PAN"
            value={
              companyData.pan
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "pan",
                value.toUpperCase()
              )
            }
            onCopy={() =>
              copyValue(
                companyData.pan,
                "PAN"
              )
            }
          />

          <CopyField
            label="CIN"
            value={
              companyData.cin
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "cin",
                value.toUpperCase()
              )
            }
            onCopy={() =>
              copyValue(
                companyData.cin,
                "CIN"
              )
            }
          />

          <Field
            label="TAN"
            value={
              companyData.tan
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "tan",
                value.toUpperCase()
              )
            }
          />

          <Field
            label="Udyam Registration Number"
            value={
              companyData.udyamNumber
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "udyamNumber",
                value
              )
            }
          />

          <Field
            label="IEC Number"
            value={
              companyData.iecNumber
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "iecNumber",
                value
              )
            }
          />

          <SelectField
            label="GST Registration Type"
            value={
              companyData.gstRegistrationType
            }
            disabled={
              !editMode
            }
            options={[
              "Regular",
              "Composition",
              "SEZ",
              "Unregistered",
            ]}
            onChange={(
              value
            ) =>
              updateField(
                "gstRegistrationType",
                value
              )
            }
          />

          <SelectField
            label="Default GST Rate"
            value={
              companyData.defaultGST
            }
            disabled={
              !editMode
            }
            options={[
              "0",
              "5",
              "12",
              "18",
              "28",
            ]}
            suffix="%"
            onChange={(
              value
            ) =>
              updateField(
                "defaultGST",
                value
              )
            }
          />
        </div>

        <div className="company-profile-toggle-grid">
          <ToggleCard
            title="GST Registered"
            description="Company is registered under GST."
            checked={
              companyData.gstRegistered
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "gstRegistered",
                value
              )
            }
          />

          <ToggleCard
            title="MSME Registered"
            description="Company holds MSME / Udyam registration."
            checked={
              companyData.msmeRegistered
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateField(
                "msmeRegistered",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          ADDRESSES
          ======================================== */}

      <CompanyPanel
        id="company-section-address"
        icon={
          <MapPin
            size={18}
          />
        }
        title="Registered & Communication Addresses"
        description="Maintain the official registered address and the address used for business communication."
      >
        <AddressSection
          title="Registered Address"
          address={
            companyData.registeredAddress
          }
          disabled={
            !editMode
          }
          onChange={
            updateRegisteredAddress
          }
        />

        <div className="company-profile-address-divider" />

        <div className="company-profile-address-heading">
          <div>
            <strong>
              Communication Address
            </strong>

            <span>
              Used for routine company
              correspondence.
            </span>
          </div>

          <label className="company-profile-checkbox">
            <input
              type="checkbox"
              checked={
                companyData
                  .communicationAddress
                  .sameAsRegistered
              }
              disabled={
                !editMode
              }
              onChange={(
                event
              ) =>
                toggleSameAddress(
                  event.target
                    .checked
                )
              }
            />

            <span>
              Same as registered address
            </span>
          </label>
        </div>

        <AddressSection
          address={
            companyData
              .communicationAddress
          }
          disabled={
            !editMode ||
            companyData
              .communicationAddress
              .sameAsRegistered
          }
          onChange={(
            field,
            value
          ) =>
            updateNestedField(
              "communicationAddress",
              field,
              value
            )
          }
        />
      </CompanyPanel>

      {/* ========================================
          CONTACTS
          ======================================== */}

      <CompanyPanel
        id="company-section-contacts"
        icon={
          <UserRound
            size={18}
          />
        }
        title="Company Contacts"
        description="Maintain authorized, accounts and sales contacts used throughout company operations."
      >
        <div className="company-profile-contact-grid">
          <ContactCard
            title="Authorized Person"
            icon={
              <ShieldCheck
                size={17}
              />
            }
            data={
              companyData
                .authorizedPerson
            }
            disabled={
              !editMode
            }
            onChange={(
              field,
              value
            ) =>
              updateNestedField(
                "authorizedPerson",
                field,
                value
              )
            }
          />

          <ContactCard
            title="Accounts Contact"
            icon={
              <BadgeIndianRupee
                size={17}
              />
            }
            data={
              companyData
                .accountsContact
            }
            disabled={
              !editMode
            }
            onChange={(
              field,
              value
            ) =>
              updateNestedField(
                "accountsContact",
                field,
                value
              )
            }
          />

          <ContactCard
            title="Sales Contact"
            icon={
              <Phone
                size={17}
              />
            }
            data={
              companyData
                .salesContact
            }
            disabled={
              !editMode
            }
            onChange={(
              field,
              value
            ) =>
              updateNestedField(
                "salesContact",
                field,
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          BANK
          ======================================== */}

      <CompanyPanel
        id="company-section-bank"
        icon={
          <Landmark
            size={18}
          />
        }
        title="Bank & Payment Information"
        description="Maintain banking details that may be shared with customers and parties for payments and verification."
      >
        <div className="company-profile-bank-warning">
          <ShieldCheck
            size={18}
          />

          <div>
            <strong>
              Sensitive company
              information
            </strong>

            <p>
              Only authorized users
              should be able to edit or
              export bank details in the
              final backend-connected
              system.
            </p>
          </div>
        </div>

        <div className="company-profile-form-grid">
          <Field
            label="Account Holder Name"
            value={
              companyData.bank
                .accountHolderName
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "accountHolderName",
                value
              )
            }
          />

          <Field
            label="Bank Name"
            value={
              companyData.bank
                .bankName
            }
            disabled={
              !editMode
            }
            icon={
              <Landmark
                size={14}
              />
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "bankName",
                value
              )
            }
          />

          <Field
            label="Bank Branch"
            value={
              companyData.bank
                .branch
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "branch",
                value
              )
            }
          />

          <CopyField
            label="Account Number"
            value={
              companyData.bank
                .accountNumber
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "accountNumber",
                value
              )
            }
            onCopy={() =>
              copyValue(
                companyData.bank
                  .accountNumber,
                "Account number"
              )
            }
          />

          <CopyField
            label="IFSC Code"
            value={
              companyData.bank
                .ifscCode
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "ifscCode",
                value.toUpperCase()
              )
            }
            onCopy={() =>
              copyValue(
                companyData.bank
                  .ifscCode,
                "IFSC code"
              )
            }
          />

          <SelectField
            label="Account Type"
            value={
              companyData.bank
                .accountType
            }
            disabled={
              !editMode
            }
            options={[
              "Current Account",
              "Savings Account",
              "Cash Credit",
              "Overdraft",
              "Other",
            ]}
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "accountType",
                value
              )
            }
          />

          <Field
            label="SWIFT / BIC Code"
            value={
              companyData.bank
                .swiftCode
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "swiftCode",
                value.toUpperCase()
              )
            }
          />

          <Field
            label="UPI ID"
            value={
              companyData.bank
                .upiId
            }
            disabled={
              !editMode
            }
            icon={
              <WalletCards
                size={14}
              />
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "upiId",
                value
              )
            }
          />

          <TextAreaField
            label="Payment Instructions"
            value={
              companyData.bank
                .paymentInstructions
            }
            disabled={
              !editMode
            }
            full
            onChange={(
              value
            ) =>
              updateNestedField(
                "bank",
                "paymentInstructions",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          LOCATIONS
          ======================================== */}

      <CompanyPanel
        id="company-section-locations"
        icon={
          <Factory
            size={18}
          />
        }
        title="Branches, Units & Locations"
        description="Manage manufacturing units, offices, warehouses and other company locations."
        action={
          editMode ? (
            <button
              type="button"
              className="company-profile-panel-action"
              onClick={
                openNewLocation
              }
            >
              <Plus
                size={13}
              />

              Add Location
            </button>
          ) : null
        }
      >
        <div className="company-profile-location-list">
          {locations.map(
            (
              location
            ) => (
              <LocationCard
                key={
                  location.id
                }
                location={
                  location
                }
                editMode={
                  editMode
                }
                onEdit={() =>
                  openEditLocation(
                    location
                  )
                }
                onDelete={() =>
                  removeLocation(
                    location.id
                  )
                }
              />
            )
          )}
        </div>

        {locations.length ===
          0 && (
          <EmptyState
            icon={
              <MapPin
                size={22}
              />
            }
            title="No company locations"
            description="Add your manufacturing units, offices, branches or warehouses."
          />
        )}
      </CompanyPanel>

      {/* ========================================
          DOCUMENTS
          ======================================== */}

      <CompanyPanel
        id="company-section-documents"
        icon={
          <FileCheck2
            size={18}
          />
        }
        title="Company Documents"
        description="Maintain certificates and company verification documents used for business and compliance."
        action={
          editMode ? (
            <>
              <input
                ref={
                  fileInputRef
                }
                type="file"
                multiple
                hidden
                accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                onChange={
                  handleDocumentUpload
                }
              />

              <button
                type="button"
                className="company-profile-panel-action"
                onClick={
                  triggerFileUpload
                }
              >
                <Upload
                  size={13}
                />

                Upload Documents
              </button>
            </>
          ) : null
        }
      >
        <div className="company-profile-document-grid">
          {documents.map(
            (
              documentItem
            ) => (
              <DocumentCard
                key={
                  documentItem.id
                }
                document={
                  documentItem
                }
                editMode={
                  editMode
                }
                onDelete={() =>
                  removeDocument(
                    documentItem.id
                  )
                }
              />
            )
          )}
        </div>

        {documents.length ===
          0 && (
          <EmptyState
            icon={
              <FilePlus2
                size={22}
              />
            }
            title="No documents uploaded"
            description="Upload GST, PAN, incorporation, bank or other company verification documents."
          />
        )}
      </CompanyPanel>

      {/* ========================================
          ERP DEFAULTS
          ======================================== */}

      <CompanyPanel
        id="company-section-operations"
        icon={
          <Warehouse
            size={18}
          />
        }
        title="Operational & ERP Defaults"
        description="Company-wide operational defaults used by production, inventory and transaction modules."
      >
        <div className="company-profile-form-grid">
          <SelectField
            label="Financial Year Starts"
            value={
              companyData
                .operations
                .financialYearStart
            }
            disabled={
              !editMode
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
              updateNestedField(
                "operations",
                "financialYearStart",
                value
              )
            }
          />

          <SelectField
            label="Financial Year Ends"
            value={
              companyData
                .operations
                .financialYearEnd
            }
            disabled={
              !editMode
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
              updateNestedField(
                "operations",
                "financialYearEnd",
                value
              )
            }
          />

          <SelectField
            label="Base Currency"
            value={
              companyData
                .operations
                .baseCurrency
            }
            disabled={
              !editMode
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
              updateNestedField(
                "operations",
                "baseCurrency",
                value
              )
            }
          />

          <SelectField
            label="Timezone"
            value={
              companyData
                .operations
                .timezone
            }
            disabled={
              !editMode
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
              updateNestedField(
                "operations",
                "timezone",
                value
              )
            }
          />

          <SelectField
            label="Date Format"
            value={
              companyData
                .operations
                .dateFormat
            }
            disabled={
              !editMode
            }
            options={[
              "DD/MM/YYYY",
              "MM/DD/YYYY",
              "YYYY-MM-DD",
            ]}
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "dateFormat",
                value
              )
            }
          />

          <SelectField
            label="Default Quantity Unit"
            value={
              companyData
                .operations
                .quantityUnit
            }
            disabled={
              !editMode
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
              updateNestedField(
                "operations",
                "quantityUnit",
                value
              )
            }
          />

          <SelectField
            label="Diameter / Length Unit"
            value={
              companyData
                .operations
                .lengthUnit
            }
            disabled={
              !editMode
            }
            options={[
              "MM",
              "CM",
              "INCH",
            ]}
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "lengthUnit",
                value
              )
            }
          />

          <Field
            label="Number of Machines"
            type="number"
            value={
              companyData
                .operations
                .totalMachines
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "totalMachines",
                value
              )
            }
          />

          <Field
            label="Primary Warehouse"
            value={
              companyData
                .operations
                .primaryWarehouse
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "primaryWarehouse",
                value
              )
            }
          />
        </div>

        <div className="company-profile-toggle-grid">
          <ToggleCard
            title="Production Approval Required"
            description="Require authorization before production begins."
            checked={
              companyData
                .operations
                .productionApprovalRequired
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "productionApprovalRequired",
                value
              )
            }
          />

          <ToggleCard
            title="Quality Check Required"
            description="Require quality confirmation before production release."
            checked={
              companyData
                .operations
                .qualityCheckRequired
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "qualityCheckRequired",
                value
              )
            }
          />

          <ToggleCard
            title="Low Stock Alerts"
            description="Notify users when inventory falls below configured levels."
            checked={
              companyData
                .operations
                .lowStockAlerts
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "lowStockAlerts",
                value
              )
            }
          />

          <ToggleCard
            title="Allow Negative Stock"
            description="Permit inventory to fall below zero during transactions."
            checked={
              companyData
                .operations
                .allowNegativeStock
            }
            disabled={
              !editMode
            }
            warning
            onChange={(
              value
            ) =>
              updateNestedField(
                "operations",
                "allowNegativeStock",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          NUMBERING
          ======================================== */}

      <CompanyPanel
        icon={
          <Hash
            size={18}
          />
        }
        title="ERP Document Numbering"
        description="Prefixes used when ERP documents and transactions are created."
      >
        <div className="company-profile-prefix-grid">
          <PrefixCard
            label="Sales Order"
            value={
              companyData
                .numbering
                .salesOrderPrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "salesOrderPrefix",
                value
              )
            }
          />

          <PrefixCard
            label="Quotation"
            value={
              companyData
                .numbering
                .quotationPrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "quotationPrefix",
                value
              )
            }
          />

          <PrefixCard
            label="Invoice"
            value={
              companyData
                .numbering
                .invoicePrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "invoicePrefix",
                value
              )
            }
          />

          <PrefixCard
            label="Purchase Order"
            value={
              companyData
                .numbering
                .purchaseOrderPrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "purchaseOrderPrefix",
                value
              )
            }
          />

          <PrefixCard
            label="GRN"
            value={
              companyData
                .numbering
                .grnPrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "grnPrefix",
                value
              )
            }
          />

          <PrefixCard
            label="Production Order"
            value={
              companyData
                .numbering
                .productionOrderPrefix
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "numbering",
                "productionOrderPrefix",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          PDF & SHARING
          ======================================== */}

      <CompanyPanel
        id="company-section-sharing"
        icon={
          <FileText
            size={18}
          />
        }
        title="Company Details PDF & Sharing"
        description="Choose which company details should appear when creating a shareable company-information document."
      >
        <div className="company-profile-share-intro">
          <div>
            <FileText
              size={21}
            />
          </div>

          <div>
            <strong>
              Share Company Details
              Without Retyping
            </strong>

            <p>
              GST, PAN, bank, address and
              approved company details
              can later be automatically
              inserted into a clean PDF
              for customers, suppliers,
              payment verification and
              business onboarding.
            </p>
          </div>

          <button
            type="button"
            onClick={
              generateCompanyPDF
            }
          >
            <Download
              size={14}
            />

            Generate PDF
          </button>
        </div>

        <div className="company-profile-toggle-grid">
          <ToggleCard
            title="Include GST Details"
            description="Show GSTIN and GST registration information."
            checked={
              companyData
                .sharing
                .includeGST
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeGST",
                value
              )
            }
          />

          <ToggleCard
            title="Include PAN"
            description="Show company PAN in the generated document."
            checked={
              companyData
                .sharing
                .includePAN
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includePAN",
                value
              )
            }
          />

          <ToggleCard
            title="Include CIN"
            description="Show company incorporation registration number."
            checked={
              companyData
                .sharing
                .includeCIN
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeCIN",
                value
              )
            }
          />

          <ToggleCard
            title="Include Bank Details"
            description="Show account name, bank, account number and IFSC."
            checked={
              companyData
                .sharing
                .includeBankDetails
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeBankDetails",
                value
              )
            }
          />

          <ToggleCard
            title="Include Registered Address"
            description="Show official registered company address."
            checked={
              companyData
                .sharing
                .includeRegisteredAddress
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeRegisteredAddress",
                value
              )
            }
          />

          <ToggleCard
            title="Include Contact Details"
            description="Show primary phone and company email."
            checked={
              companyData
                .sharing
                .includeContactDetails
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeContactDetails",
                value
              )
            }
          />

          <ToggleCard
            title="Include Website"
            description="Show company website in shared documents."
            checked={
              companyData
                .sharing
                .includeWebsite
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeWebsite",
                value
              )
            }
          />

          <ToggleCard
            title="Include Authorized Person"
            description="Show authorized representative information."
            checked={
              companyData
                .sharing
                .includeAuthorizedPerson
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "includeAuthorizedPerson",
                value
              )
            }
          />
        </div>

        <div className="company-profile-share-footer-field">
          <TextAreaField
            label="PDF Footer / Verification Note"
            value={
              companyData
                .sharing
                .footerNote
            }
            disabled={
              !editMode
            }
            onChange={(
              value
            ) =>
              updateNestedField(
                "sharing",
                "footerNote",
                value
              )
            }
          />
        </div>
      </CompanyPanel>

      {/* ========================================
          SYSTEM NOTICE
          ======================================== */}

      <section className="company-profile-backend-note">
        <CircleAlert
          size={19}
        />

        <div>
          <strong>
            Shared Company Master
            Interface
          </strong>

          <p>
            Company information is now
            managed through the shared
            Company Management frontend
            context. During backend
            integration, this shared
            source can be connected to
            API and database services
            without rebuilding this UI.
          </p>
        </div>

        <span>
          Backend Ready
        </span>
      </section>

      {/* ========================================
          SAVE BAR
          ======================================== */}

      {editMode &&
        hasChanges && (
          <div className="company-profile-save-bar">
            <div>
              <strong>
                Unsaved company changes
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
                  cancelEditing
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary"
                onClick={
                  saveCompanyData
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
        <div className="company-profile-toast">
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

      {/* ========================================
          LOCATION MODAL
          ======================================== */}

      {showLocationModal && (
        <div
          className="company-profile-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setShowLocationModal(
                false
              );

              setEditingLocation(
                null
              );
            }
          }}
        >
          <div className="company-profile-modal">
            <div className="company-profile-modal-header">
              <div>
                <p>
                  COMPANY LOCATION
                </p>

                <h2>
                  {editingLocation
                    ? "Edit Location"
                    : "Add New Location"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowLocationModal(
                    false
                  );

                  setEditingLocation(
                    null
                  );
                }}
              >
                <X
                  size={18}
                />
              </button>
            </div>

            <div className="company-profile-modal-body">
              <div className="company-profile-modal-grid">
                <Field
                  label="Location Name"
                  value={
                    locationForm.name
                  }
                  required
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        name:
                          value,
                      })
                    )
                  }
                />

                <SelectField
                  label="Location Type"
                  value={
                    locationForm.type
                  }
                  options={[
                    "Manufacturing Unit",
                    "Warehouse",
                    "Corporate Office",
                    "Branch Office",
                    "Sales Office",
                    "Other",
                  ]}
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        type:
                          value,
                      })
                    )
                  }
                />

                <Field
                  label="Location Code"
                  value={
                    locationForm.code
                  }
                  required
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        code:
                          value.toUpperCase(),
                      })
                    )
                  }
                />

                <SelectField
                  label="Status"
                  value={
                    locationForm.status
                  }
                  options={[
                    "Active",
                    "Inactive",
                  ]}
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        status:
                          value,
                      })
                    )
                  }
                />

                <Field
                  label="Manager / Responsible Person"
                  value={
                    locationForm.manager
                  }
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        manager:
                          value,
                      })
                    )
                  }
                />

                <Field
                  label="Contact Number"
                  value={
                    locationForm.contact
                  }
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        contact:
                          value,
                      })
                    )
                  }
                />

                <TextAreaField
                  label="Address"
                  value={
                    locationForm.address
                  }
                  full
                  onChange={(
                    value
                  ) =>
                    setLocationForm(
                      (
                        current
                      ) => ({
                        ...current,

                        address:
                          value,
                      })
                    )
                  }
                />
              </div>

              <ToggleCard
                title="Primary Company Location"
                description="Mark this as the company's principal operational location."
                checked={
                  locationForm.primary
                }
                onChange={(
                  value
                ) =>
                  setLocationForm(
                    (
                      current
                    ) => ({
                      ...current,

                      primary:
                        value,
                    })
                  )
                }
              />
            </div>

            <div className="company-profile-modal-footer">
              <button
                type="button"
                onClick={() => {
                  setShowLocationModal(
                    false
                  );

                  setEditingLocation(
                    null
                  );
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary"
                onClick={
                  saveLocation
                }
              >
                <Save
                  size={14}
                />

                {editingLocation
                  ? "Update Location"
                  : "Add Location"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================
   PANEL
   ======================================== */

function CompanyPanel({
  id,
  icon,
  title,
  description,
  action,
  children,
}) {
  return (
    <section
      id={id}
      className="company-profile-panel"
    >
      <div className="company-profile-panel-header">
        <div className="company-profile-panel-heading">
          <div className="company-profile-panel-icon">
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

        {action && (
          <div>
            {action}
          </div>
        )}
      </div>

      <div className="company-profile-panel-body">
        {children}
      </div>
    </section>
  );
}

/* ========================================
   SUMMARY
   ======================================== */

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`company-profile-summary-card ${type}`}
    >
      <div className="company-profile-summary-icon">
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
   FIELD
   ======================================== */

function Field({
  label,
  value,
  type = "text",
  disabled = false,
  required = false,
  icon,
  onChange,
}) {
  return (
    <div className="company-profile-field">
      <label>
        {label}

        {required && (
          <span>
            *
          </span>
        )}
      </label>

      <div
        className={`company-profile-input-wrapper ${
          disabled
            ? "readonly"
            : ""
        }`}
      >
        {icon && (
          <div className="company-profile-input-icon">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={
            value ?? ""
          }
          disabled={
            disabled
          }
          className={
            icon
              ? "with-icon"
              : ""
          }
          onChange={(
            event
          ) =>
            onChange?.(
              event.target.value
            )
          }
        />
      </div>
    </div>
  );
}

/* ========================================
   COPY FIELD
   ======================================== */

function CopyField({
  label,
  value,
  disabled,
  onChange,
  onCopy,
}) {
  return (
    <div className="company-profile-field">
      <label>
        {label}
      </label>

      <div
        className={`company-profile-copy-field ${
          disabled
            ? "readonly"
            : ""
        }`}
      >
        <input
          value={
            value ?? ""
          }
          disabled={
            disabled
          }
          onChange={(
            event
          ) =>
            onChange?.(
              event.target.value
            )
          }
        />

        <button
          type="button"
          onClick={
            onCopy
          }
          aria-label={`Copy ${label}`}
        >
          <Copy
            size={14}
          />
        </button>
      </div>
    </div>
  );
}

/* ========================================
   SELECT
   ======================================== */

function SelectField({
  label,
  value,
  options,
  disabled = false,
  suffix,
  onChange,
}) {
  return (
    <div className="company-profile-field">
      <label>
        {label}
      </label>

      <div
        className={`company-profile-select-wrapper ${
          disabled
            ? "readonly"
            : ""
        }`}
      >
        <select
          value={
            value
          }
          disabled={
            disabled
          }
          onChange={(
            event
          ) =>
            onChange?.(
              event.target.value
            )
          }
        >
          {options.map(
            (
              option
            ) => (
              <option
                key={
                  option
                }
                value={
                  option
                }
              >
                {option}
                {suffix ||
                  ""}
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
   TEXT AREA
   ======================================== */

function TextAreaField({
  label,
  value,
  disabled = false,
  full = false,
  onChange,
}) {
  return (
    <div
      className={`company-profile-textarea-field ${
        full
          ? "full"
          : ""
      }`}
    >
      <label>
        {label}
      </label>

      <textarea
        rows={4}
        value={
          value ?? ""
        }
        disabled={
          disabled
        }
        onChange={(
          event
        ) =>
          onChange?.(
            event.target.value
          )
        }
      />
    </div>
  );
}

/* ========================================
   ADDRESS SECTION
   ======================================== */

function AddressSection({
  title,
  address,
  disabled,
  onChange,
}) {
  return (
    <div className="company-profile-address-section">
      {title && (
        <div className="company-profile-address-heading">
          <div>
            <strong>
              {title}
            </strong>

            <span>
              Official company
              address information.
            </span>
          </div>
        </div>
      )}

      <div className="company-profile-form-grid">
        <Field
          label="Address Line 1"
          value={
            address.addressLine1
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "addressLine1",
              value
            )
          }
        />

        <Field
          label="Address Line 2"
          value={
            address.addressLine2
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "addressLine2",
              value
            )
          }
        />

        <Field
          label="City"
          value={
            address.city
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "city",
              value
            )
          }
        />

        <Field
          label="District"
          value={
            address.district
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "district",
              value
            )
          }
        />

        <Field
          label="State"
          value={
            address.state
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "state",
              value
            )
          }
        />

        <Field
          label="Country"
          value={
            address.country
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "country",
              value
            )
          }
        />

        <Field
          label="Postal / PIN Code"
          value={
            address.postalCode
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "postalCode",
              value
            )
          }
        />
      </div>
    </div>
  );
}

/* ========================================
   CONTACT CARD
   ======================================== */

function ContactCard({
  title,
  icon,
  data,
  disabled,
  onChange,
}) {
  return (
    <div className="company-profile-contact-card">
      <div className="company-profile-contact-card-header">
        <div>
          {icon}
        </div>

        <strong>
          {title}
        </strong>
      </div>

      <Field
        label="Name"
        value={
          data.name
        }
        disabled={
          disabled
        }
        onChange={(
          value
        ) =>
          onChange(
            "name",
            value
          )
        }
      />

      {"designation" in
        data && (
        <Field
          label="Designation"
          value={
            data.designation
          }
          disabled={
            disabled
          }
          onChange={(
            value
          ) =>
            onChange(
              "designation",
              value
            )
          }
        />
      )}

      <Field
        label="Email"
        value={
          data.email
        }
        type="email"
        disabled={
          disabled
        }
        onChange={(
          value
        ) =>
          onChange(
            "email",
            value
          )
        }
      />

      <Field
        label="Phone"
        value={
          data.phone
        }
        disabled={
          disabled
        }
        onChange={(
          value
        ) =>
          onChange(
            "phone",
            value
          )
        }
      />
    </div>
  );
}

/* ========================================
   TOGGLE CARD
   ======================================== */

function ToggleCard({
  title,
  description,
  checked,
  disabled = false,
  warning = false,
  onChange,
}) {
  return (
    <div className="company-profile-toggle-card">
      <div>
        <div
          className={`company-profile-toggle-card-icon ${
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
        disabled={
          disabled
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
  disabled = false,
  onChange,
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={
        checked
      }
      disabled={
        disabled
      }
      className={`company-profile-toggle ${
        checked
          ? "active"
          : ""
      }`}
      onClick={() =>
        onChange?.(
          !checked
        )
      }
    >
      <span />
    </button>
  );
}

/* ========================================
   LOCATION CARD
   ======================================== */

function LocationCard({
  location,
  editMode,
  onEdit,
  onDelete,
}) {
  return (
    <div className="company-profile-location-card">
      <div className="company-profile-location-icon">
        {location.type ===
        "Warehouse" ? (
          <Warehouse
            size={18}
          />
        ) : (
          <Factory
            size={18}
          />
        )}
      </div>

      <div className="company-profile-location-content">
        <div className="company-profile-location-title">
          <div>
            <strong>
              {
                location.name
              }
            </strong>

            <span>
              {
                location.code
              }
            </span>
          </div>

          <div>
            {location.primary && (
              <span className="company-profile-primary-badge">
                Primary
              </span>
            )}

            <span
              className={`company-profile-status-badge ${String(
                location.status ||
                  "inactive"
              ).toLowerCase()}`}
            >
              {
                location.status
              }
            </span>
          </div>
        </div>

        <p>
          {
            location.type
          }
        </p>

        <div className="company-profile-location-meta">
          <span>
            <MapPin
              size={12}
            />

            {
              location.address ||
              "No address"
            }
          </span>

          <span>
            <UserRound
              size={12}
            />

            {
              location.manager ||
              "No manager"
            }
          </span>

          <span>
            <Phone
              size={12}
            />

            {
              location.contact ||
              "No contact"
            }
          </span>
        </div>
      </div>

      {editMode && (
        <div className="company-profile-location-actions">
          <button
            type="button"
            onClick={
              onEdit
            }
          >
            <Edit3
              size={14}
            />
          </button>

          <button
            type="button"
            className="danger"
            onClick={
              onDelete
            }
          >
            <Trash2
              size={14}
            />
          </button>
        </div>
      )}
    </div>
  );
}

/* ========================================
   DOCUMENT CARD
   ======================================== */

function DocumentCard({
  document,
  editMode,
  onDelete,
}) {
  return (
    <div className="company-profile-document-card">
      <div className="company-profile-document-icon">
        <FileText
          size={19}
        />
      </div>

      <div className="company-profile-document-content">
        <div>
          <strong>
            {
              document.name
            }
          </strong>

          <span
            className={`company-profile-document-status ${String(
              document.status ||
                "uploaded"
            ).toLowerCase()}`}
          >
            {
              document.status
            }
          </span>
        </div>

        <p>
          {
            document.type
          }
        </p>

        <span>
          {
            document.fileName
          }
        </span>

        <small>
          Uploaded{" "}
          {
            document.uploadedOn
          }
        </small>
      </div>

      {editMode && (
        <button
          type="button"
          onClick={
            onDelete
          }
        >
          <Trash2
            size={14}
          />
        </button>
      )}
    </div>
  );
}

/* ========================================
   PREFIX CARD
   ======================================== */

function PrefixCard({
  label,
  value,
  disabled,
  onChange,
}) {
  return (
    <div className="company-profile-prefix-card">
      <span>
        {label}
      </span>

      <input
        type="text"
        maxLength={8}
        value={
          value
        }
        disabled={
          disabled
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
      />

      <small>
        Example:{" "}
        {value ||
          "DOC"}
        -2026-0001
      </small>
    </div>
  );
}

/* ========================================
   EMPTY STATE
   ======================================== */

function EmptyState({
  icon,
  title,
  description,
}) {
  return (
    <div className="company-profile-empty-state">
      <div>
        {icon}
      </div>

      <strong>
        {title}
      </strong>

      <p>
        {description}
      </p>
    </div>
  );
}

export default CompanyProfileDetailsPage;