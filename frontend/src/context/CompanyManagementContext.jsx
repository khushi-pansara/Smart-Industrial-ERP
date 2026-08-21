import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/* ========================================
   STORAGE
   ======================================== */

const COMPANY_STORAGE_KEY =
  "plantaura-company-management-data";

/* ========================================
   DEFAULT COMPANY MASTER DATA
   ======================================== */

const defaultCompanyData = {
  identity: {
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

    description:
      "Manufacturer and supplier of engineering plastic rods, sheets and industrial polymer products.",
  },

  legal: {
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

    gstRegistered:
      true,

    msmeRegistered:
      true,

    gstRegistrationType:
      "Regular",

    defaultGST:
      "18",
  },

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

  contacts: {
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

    accounts: {
      name:
        "Accounts Department",

      designation:
        "Accounts",

      email:
        "accounts@cpplindustries.com",

      phone:
        "+91 98765 43211",
    },

    sales: {
      name:
        "Sales Department",

      designation:
        "Sales",

      email:
        "sales@cpplindustries.com",

      phone:
        "+91 98765 43212",
    },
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

/* ========================================
   DEFAULT LOCATIONS
   ======================================== */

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

/* ========================================
   DEFAULT DOCUMENTS
   ======================================== */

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
   INITIAL STATE
   ======================================== */

const createDefaultState =
  () => ({
    company:
      structuredClone(
        defaultCompanyData
      ),

    locations:
      structuredClone(
        defaultLocations
      ),

    documents:
      structuredClone(
        defaultDocuments
      ),

    lastUpdated:
      null,
  });

/* ========================================
   CONTEXT
   ======================================== */

const CompanyManagementContext =
  createContext(null);

/* ========================================
   PROVIDER
   ======================================== */

export function CompanyManagementProvider({
  children,
}) {
  const [
    state,
    setState,
  ] = useState(() => {
    try {
      const stored =
        window.localStorage.getItem(
          COMPANY_STORAGE_KEY
        );

      if (!stored) {
        return createDefaultState();
      }

      const parsed =
        JSON.parse(
          stored
        );

      return {
        ...createDefaultState(),
        ...parsed,

        company: {
          ...defaultCompanyData,
          ...parsed.company,

          identity: {
            ...defaultCompanyData.identity,
            ...parsed.company?.identity,
          },

          legal: {
            ...defaultCompanyData.legal,
            ...parsed.company?.legal,
          },

          registeredAddress: {
            ...defaultCompanyData.registeredAddress,
            ...parsed.company
              ?.registeredAddress,
          },

          communicationAddress: {
            ...defaultCompanyData.communicationAddress,
            ...parsed.company
              ?.communicationAddress,
          },

          contacts: {
            ...defaultCompanyData.contacts,
            ...parsed.company?.contacts,

            authorizedPerson: {
              ...defaultCompanyData.contacts
                .authorizedPerson,
              ...parsed.company?.contacts
                ?.authorizedPerson,
            },

            accounts: {
              ...defaultCompanyData.contacts
                .accounts,
              ...parsed.company?.contacts
                ?.accounts,
            },

            sales: {
              ...defaultCompanyData.contacts
                .sales,
              ...parsed.company?.contacts
                ?.sales,
            },
          },

          bank: {
            ...defaultCompanyData.bank,
            ...parsed.company?.bank,
          },

          operations: {
            ...defaultCompanyData.operations,
            ...parsed.company
              ?.operations,
          },

          numbering: {
            ...defaultCompanyData.numbering,
            ...parsed.company
              ?.numbering,
          },

          sharing: {
            ...defaultCompanyData.sharing,
            ...parsed.company
              ?.sharing,
          },
        },

        locations:
          Array.isArray(
            parsed.locations
          )
            ? parsed.locations
            : defaultLocations,

        documents:
          Array.isArray(
            parsed.documents
          )
            ? parsed.documents
            : defaultDocuments,
      };
    } catch {
      return createDefaultState();
    }
  });

  /* ========================================
     AUTOMATIC FRONTEND PERSISTENCE
     ======================================== */

  useEffect(() => {
    window.localStorage.setItem(
      COMPANY_STORAGE_KEY,
      JSON.stringify(
        state
      )
    );
  }, [
    state,
  ]);

  /* ========================================
     COMPANY UPDATE
     ======================================== */

  const updateCompanySection = (
    section,
    updates
  ) => {
    setState(
      (current) => ({
        ...current,

        company: {
          ...current.company,

          [section]: {
            ...current.company[
              section
            ],

            ...updates,
          },
        },

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     ONE FIELD
     ======================================== */

  const updateCompanyField = (
    section,
    field,
    value
  ) => {
    updateCompanySection(
      section,
      {
        [field]:
          value,
      }
    );
  };

  /* ========================================
     CONTACT
     ======================================== */

  const updateContact = (
    contactType,
    field,
    value
  ) => {
    setState(
      (current) => ({
        ...current,

        company: {
          ...current.company,

          contacts: {
            ...current.company
              .contacts,

            [contactType]: {
              ...current.company
                .contacts[
                contactType
              ],

              [field]:
                value,
            },
          },
        },

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     LOCATIONS
     ======================================== */

  const addLocation = (
    location
  ) => {
    setState(
      (current) => ({
        ...current,

        locations: [
          ...current.locations,

          {
            ...location,

            id:
              location.id ||
              `LOC-${Date.now()}`,
          },
        ],

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  const updateLocation = (
    id,
    updates
  ) => {
    setState(
      (current) => ({
        ...current,

        locations:
          current.locations.map(
            (location) =>
              location.id === id
                ? {
                    ...location,
                    ...updates,
                  }
                : location
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  const deleteLocation = (
    id
  ) => {
    setState(
      (current) => ({
        ...current,

        locations:
          current.locations.filter(
            (location) =>
              location.id !== id
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     DOCUMENTS
     ======================================== */

  const addDocument = (
    document
  ) => {
    setState(
      (current) => ({
        ...current,

        documents: [
          ...current.documents,

          {
            ...document,

            id:
              document.id ||
              `DOC-${Date.now()}`,
          },
        ],

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  const updateDocument = (
    id,
    updates
  ) => {
    setState(
      (current) => ({
        ...current,

        documents:
          current.documents.map(
            (document) =>
              document.id === id
                ? {
                    ...document,
                    ...updates,
                  }
                : document
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  const deleteDocument = (
    id
  ) => {
    setState(
      (current) => ({
        ...current,

        documents:
          current.documents.filter(
            (document) =>
              document.id !== id
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     REPLACE COMPLETE COMPANY DATA
     ======================================== */

  const replaceCompanyData = (
    company
  ) => {
    setState(
      (current) => ({
        ...current,

        company:
          structuredClone(
            company
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     REPLACE LOCATIONS
     ======================================== */

  const replaceLocations = (
    locations
  ) => {
    setState(
      (current) => ({
        ...current,

        locations:
          structuredClone(
            locations
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     REPLACE DOCUMENTS
     ======================================== */

  const replaceDocuments = (
    documents
  ) => {
    setState(
      (current) => ({
        ...current,

        documents:
          structuredClone(
            documents
          ),

        lastUpdated:
          new Date().toISOString(),
      })
    );
  };

  /* ========================================
     RESET
     ======================================== */

  const resetCompanyManagementData =
    () => {
      const freshState =
        createDefaultState();

      setState(
        freshState
      );
    };

  /* ========================================
     PROFILE COMPLETION
     ======================================== */

  const profileCompletion =
    useMemo(() => {
      const company =
        state.company;

      const requiredFields = [
        company.identity
          .legalName,

        company.identity
          .displayName,

        company.identity
          .companyCode,

        company.identity
          .primaryEmail,

        company.identity
          .primaryPhone,

        company.legal
          .gstin,

        company.legal
          .pan,

        company.registeredAddress
          .addressLine1,

        company.registeredAddress
          .city,

        company.registeredAddress
          .state,

        company.registeredAddress
          .postalCode,

        company.bank
          .bankName,

        company.bank
          .accountNumber,

        company.bank
          .ifscCode,
      ];

      const completed =
        requiredFields.filter(
          (value) =>
            String(
              value || ""
            ).trim()
        ).length;

      return Math.round(
        (completed /
          requiredFields.length) *
          100
      );
    }, [
      state.company,
    ]);

  /* ========================================
     PRIMARY LOCATION
     ======================================== */

  const primaryLocation =
    useMemo(
      () =>
        state.locations.find(
          (location) =>
            location.primary
        ) ||
        state.locations[0] ||
        null,
      [
        state.locations,
      ]
    );

  /* ========================================
     ACTIVE LOCATIONS
     ======================================== */

  const activeLocations =
    useMemo(
      () =>
        state.locations.filter(
          (location) =>
            location.status ===
            "Active"
        ),
      [
        state.locations,
      ]
    );

  /* ========================================
     VERIFIED DOCUMENTS
     ======================================== */

  const verifiedDocuments =
    useMemo(
      () =>
        state.documents.filter(
          (document) =>
            document.status ===
            "Verified"
        ),
      [
        state.documents,
      ]
    );

  /* ========================================
     CONTEXT VALUE
     ======================================== */

  const value =
    useMemo(
      () => ({
        company:
          state.company,

        locations:
          state.locations,

        documents:
          state.documents,

        lastUpdated:
          state.lastUpdated,

        profileCompletion,

        primaryLocation,

        activeLocations,

        verifiedDocuments,

        updateCompanySection,

        updateCompanyField,

        updateContact,

        addLocation,

        updateLocation,

        deleteLocation,

        addDocument,

        updateDocument,

        deleteDocument,

        replaceCompanyData,

        replaceLocations,

        replaceDocuments,

        resetCompanyManagementData,
      }),
      [
        state,
        profileCompletion,
        primaryLocation,
        activeLocations,
        verifiedDocuments,
      ]
    );

  return (
    <CompanyManagementContext.Provider
      value={value}
    >
      {children}
    </CompanyManagementContext.Provider>
  );
}

/* ========================================
   HOOK
   ======================================== */

export function useCompanyManagement() {
  const context =
    useContext(
      CompanyManagementContext
    );

  if (!context) {
    throw new Error(
      "useCompanyManagement must be used inside CompanyManagementProvider."
    );
  }

  return context;
}

/* ========================================
   EXPORT DEFAULTS IF NEEDED
   ======================================== */

export {
  defaultCompanyData,
  defaultDocuments,
  defaultLocations,
};