const navigationConfig = [
  {
    id: "home",
    title: "Home",
    route: "/home",
    hasDropdown: false,
  },

  {
    id: "orders",
    title: "Orders",
    hasDropdown: true,

    children: [
      {
        id: "order-overview",
        title: "Order Overview",
        route: "/home/orders/overview",
      },

      {
        id: "all-orders",
        title: "All Orders",
        route: "/home/orders/all",
      },

      {
        id: "create-order",
        title: "Create Order",
        route: "/home/orders/create",
      },

      {
        id: "production-orders",
        title: "Production Orders",
        route: "/home/orders/production",
      },

      {
        id: "dispatch-delivery",
        title: "Dispatch & Delivery",
        route: "/home/orders/dispatch",
      },

      {
        id: "exceptions",
        title: "Exceptions & After Sales",
        route: "/home/orders/exceptions",
      },

      {
        id: "order-history",
        title: "Order Reports & History",
        route: "/home/orders/history",
      },
    ],
  },

  {
    id: "production",
    title: "Production",
    hasDropdown: true,
    children: [],
  },

  {
    id: "inventory",
    title: "Inventory",
    hasDropdown: true,
    children: [],
  },

  {
    id: "sales",
    title: "Sales",
    hasDropdown: true,
    children: [],
  },

  {
    id: "purchase",
    title: "Purchase",
    hasDropdown: true,
    children: [],
  },

  {
    id: "crm",
    title: "CRM",
    hasDropdown: true,
    children: [],
  },

  {
    id: "reports",
    title: "Reports & Analytics",
    hasDropdown: true,
    children: [],
  },

  {
    id: "ai",
    title: "AI Business Assistant",
    hasDropdown: false,
    badge: "New",
  },

  {
    id: "notifications",
    title: "Notifications",
    hasDropdown: false,
    badge: "12",
  },

  {
    id: "settings",
    title: "Settings",
    hasDropdown: false,
  },

  {
    id: "users",
    title: "User Management",
    hasDropdown: false,
  },

  {
    id: "company",
    title: "Company Management",
    hasDropdown: false,
  },
];

export default navigationConfig;