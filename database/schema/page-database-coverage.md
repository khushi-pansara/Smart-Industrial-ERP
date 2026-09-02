# Page to Database Coverage Mapping

This document explicitly maps every page and sub-page in the React frontend (`App.jsx` routes) to the exact MongoDB collections required to render it and accept form submissions. 

*(Note: Collections marked with **[MISSING]** need to be implemented in the backend to fully support the frontend).*

---

## 1. Auth & Home
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/login` | Credentials validation | `User` | Existing |
| `/home` (Dashboard) | Aggregate statistics, alerts | `Order`, `Sales`, `Purchase`, `Inventory` | Existing |

## 2. Orders Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/orders/all` | Order list | `Order`, `Customer` | Existing |
| `/orders/create` | Customers, Products, Create form | `Order`, `OrderItem`, `Customer`, `Product` | Existing |
| `/orders/production` | Production links to orders | `Order`, `Production` | Existing |
| `/orders/dispatch` | Delivery status tracking | `Order`, `InventoryMovement` | Existing |
| `/orders/exceptions` | After-sales/Returns | `Order`, `Sales` | Existing |

## 3. Production Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/production/planning` | Work orders, BOM | `Production`, `Order` | Existing |
| `/production/machines` | Machine allocation list | **[MISSING]** `Machine`, `Production` | Partial |
| `/production/entry` | Run metrics | `Production` | Existing |
| `/production/wip` | In-progress jobs | `Production` | Existing |
| `/production/quality` | QC metrics and passes | **[MISSING]** `QualityInspection`, `Production` | Partial |
| `/production/history` | Historical logs | `Production` | Existing |

## 4. Inventory Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/inventory/raw-materials` | Stock list (Raw) | `Inventory`, `Product`, `Category` | Existing |
| `/inventory/finished-goods`| Stock list (Finished) | `Inventory`, `Product`, `Category` | Existing |
| `/inventory/stock-entry` | Manual stock in | `Inventory`, `InventoryMovement` | Existing |
| `/inventory/stock-issue` | Manual stock out | `Inventory`, `InventoryMovement` | Existing |
| `/inventory/stock-transfer`| Location movement | `InventoryMovement`, `Warehouse` | Existing |
| `/inventory/low-stock` | Reorder level checks | `Inventory`, `Product` | Existing |

## 5. Sales Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/sales/customers` | Customer directory | `Customer` | Existing |
| `/sales/quotations` | Quotation builder & list | **[MISSING]** `Quotation`, `Product`, `Customer` | Missing |
| `/sales/orders` | Sales orders | `Order`, `Customer` | Existing |
| `/sales/invoices` | Billing | **[MISSING]** `Invoice`, `Customer` | Missing |
| `/sales/payments` | Receivables tracking | **[MISSING]** `PaymentReceipt`, `Invoice` | Missing |
| `/sales/returns` | Sales return logs | `Sales` (or explicit `SalesReturn`) | Existing |

## 6. Purchase Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/purchase/suppliers` | Supplier directory | `Supplier` | Existing |
| `/purchase/requests` | PR workflows | **[MISSING]** `PurchaseRequest`, `Department` | Missing |
| `/purchase/orders` | PO generation | `Purchase`, `PurchaseItem`, `Supplier` | Existing |
| `/purchase/grn` | Goods receipts | **[MISSING]** `GoodsReceiptNote`, `Purchase` | Missing |
| `/purchase/payments` | Payables tracking | **[MISSING]** `PaymentVoucher`, `Supplier` | Missing |

## 7. CRM Module
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/crm/contacts` | Business contacts | `Customer` | Existing |
| `/crm/leads` | Leads & Pipelines | **[MISSING]** `Lead`, `Opportunity` | Missing |
| `/crm/activities` | Call logs, emails | **[MISSING]** `Interaction`, `User` | Missing |
| `/crm/history` | Relationship lifecycle | `Customer`, **[MISSING]** `Interaction` | Partial |

## 8. General & Settings
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/reports/*` | Analytics datasets | `Report` | Existing |
| `/notifications` | Notification tray | `Notification` | Existing |
| `/settings/*` | Configuration state | `Settings` | Existing |
| `/company-management/*` | Business Profile | `Company` | Existing |

## 9. User Management
| Frontend Page | Data Required | Required Collections | API/Backend Support |
| --- | --- | --- | --- |
| `/user-management/users` | Directory | `User`, `Department` | Existing |
| `/user-management/roles` | RBAC config | **[MISSING]** `Role` | Missing |
| `/user-management/access` | Approval flows | **[MISSING]** `AccessRequest`, `AuditLog`| Missing |
