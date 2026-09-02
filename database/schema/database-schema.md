# Complete Database Schema

This document outlines the detailed field-level schema for all collections required to run the Smart-Industrial-ERP application. 

It contains both **Existing Collections** (which are supported by current Mongoose backend models) and **Missing Collections** (which are required by the frontend pages but do not yet exist in the backend).

All collections are mapped to MongoDB (NoSQL) architecture.

---

## 1. Auth & User Management

### User (Existing)
*Supports: Login, Profile, User List*
- `_id`: ObjectId
- `username`: String (Required, Unique)
- `email`: String (Required, Unique, Indexed)
- `password`: String (Required, Hashed)
- `fullName`: String (Required)
- `role`: String (e.g., 'admin', 'manager', 'user')
- `company`: ObjectId (Ref: Company)
- `department`: String
- `phone`: String
- `accessLevel`: String
- `userCode`: String (Unique)
- `status`: String (Default: 'active')
- `lastLogin`: Date
- `createdAt`, `updatedAt`: Date

### Role (Missing - Required for RolesPermissionsPage)
*Supports: RolesPermissionsPage*
- `_id`: ObjectId
- `roleName`: String (Required, Unique)
- `description`: String
- `permissions`: Array of Strings (e.g., `["create_order", "view_reports"]`)
- `company`: ObjectId (Ref: Company)
- `createdAt`, `updatedAt`: Date

### AccessRequest (Missing - Required for AccessRequestsActivityPage)
*Supports: Access Requests & Activity Log*
- `_id`: ObjectId
- `user`: ObjectId (Ref: User)
- `requestedRole`: String
- `reason`: String
- `status`: String ('pending', 'approved', 'rejected')
- `reviewedBy`: ObjectId (Ref: User)
- `createdAt`, `updatedAt`: Date

---

## 2. Company & Master Data

### Company (Existing)
*Supports: Company Profile, Configuration*
- `_id`: ObjectId
- `code`: String (Required, Unique)
- `name`: String (Required)
- `legalName`, `businessType`, `industry`: String
- `contacts`: Embedded Object (primaryEmail, primaryPhone, etc.)
- `registeredAddress`, `communicationAddress`: Embedded Objects
- `gstin`, `pan`, `cin`: String
- `locations`: Array of Objects (Branches)
- `documents`: Array of Objects
- `status`: String
- `createdAt`, `updatedAt`: Date

### Department (Existing)
- `_id`: ObjectId
- `code`: String (Required, Unique)
- `name`: String (Required)
- `company`: ObjectId (Ref: Company)
- `manager`: String
- `isActive`: Boolean
- `createdAt`, `updatedAt`: Date

### Employee (Existing)
- `_id`: ObjectId
- `employeeCode`: String (Unique)
- `fullName`: String (Required)
- `email`, `phone`: String
- `department`: ObjectId (Ref: Department)
- `designation`: String
- `company`: ObjectId (Ref: Company)
- `user`: ObjectId (Ref: User, Optional)
- `isActive`: Boolean
- `createdAt`, `updatedAt`: Date

---

## 3. CRM Module

### Customer (Existing)
*Supports: Business Contacts, Sales Orders*
- `_id`: ObjectId
- `customerCode`: String (Unique)
- `company`: String (Required)
- `contactPerson`, `phone`, `email`: String
- `gstin`, `city`, `state`: String
- `creditLimit`, `outstanding`, `totalSales`: Number
- `status`: String
- `createdAt`, `updatedAt`: Date

### Lead (Missing - Required for LeadsOpportunitiesPage)
*Supports: Leads Management*
- `_id`: ObjectId
- `leadName`: String (Required)
- `companyName`: String
- `contactDetails`: Embedded Object (phone, email)
- `source`: String (e.g., 'Website', 'Referral')
- `assignedTo`: ObjectId (Ref: User)
- `status`: String ('New', 'Contacted', 'Qualified', 'Lost')
- `createdAt`, `updatedAt`: Date

### Opportunity (Missing - Required for LeadsOpportunitiesPage)
*Supports: Pipeline Management*
- `_id`: ObjectId
- `opportunityName`: String (Required)
- `lead`: ObjectId (Ref: Lead)
- `customer`: ObjectId (Ref: Customer)
- `expectedValue`: Number
- `probability`: Number (0-100)
- `stage`: String ('Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost')
- `expectedCloseDate`: Date
- `assignedTo`: ObjectId (Ref: User)
- `createdAt`, `updatedAt`: Date

### Interaction / Activity (Missing - Required for FollowUpsActivitiesPage)
*Supports: CRM Activity Tracking*
- `_id`: ObjectId
- `type`: String ('Call', 'Email', 'Meeting', 'Task')
- `relatedEntity`: String ('Lead', 'Opportunity', 'Customer')
- `entityId`: ObjectId
- `description`: String
- `date`: Date
- `assignedTo`: ObjectId (Ref: User)
- `status`: String ('Pending', 'Completed')
- `createdAt`, `updatedAt`: Date

---

## 4. Sales Module

### Quotation (Missing - Required for QuotationsPage)
*Supports: Quotations & Estimates*
- `_id`: ObjectId
- `quotationNumber`: String (Required, Unique)
- `customer`: ObjectId (Ref: Customer)
- `validUntil`: Date
- `items`: Array of Embedded Objects (product, qty, rate, amount)
- `subtotal`, `taxAmount`, `grandTotal`: Number
- `status`: String ('Draft', 'Sent', 'Accepted', 'Rejected')
- `createdAt`, `updatedAt`: Date

### Order (Existing)
*Supports: Sales Orders*
- `_id`: ObjectId
- `orderNumber`: String (Required, Unique)
- `customer`: ObjectId (Ref: Customer)
- `orderDate`, `deliveryDate`: Date
- `billingAddress`, `shippingAddress`: String
- `subtotal`, `gstAmount`, `grandTotal`: Number
- `status`: String
- `createdAt`, `updatedAt`: Date

### OrderItem (Existing)
*Supports: Order line items*
- `_id`: ObjectId
- `order`: ObjectId (Ref: Order)
- `product`: ObjectId (Ref: Product)
- `quantity`: Number (Required)
- `rate`, `amount`: Number
- `createdAt`, `updatedAt`: Date

### Invoice (Missing - Required for InvoicesPage)
*Supports: Invoicing and Billing*
- `_id`: ObjectId
- `invoiceNumber`: String (Required, Unique)
- `order`: ObjectId (Ref: Order)
- `customer`: ObjectId (Ref: Customer)
- `issueDate`, `dueDate`: Date
- `items`: Array of Embedded Objects
- `subtotal`, `taxAmount`, `grandTotal`: Number
- `amountPaid`: Number
- `status`: String ('Unpaid', 'Partial', 'Paid', 'Overdue')
- `createdAt`, `updatedAt`: Date

### PaymentReceipt (Missing - Required for PaymentsReceivablesPage)
*Supports: Receivables tracking*
- `_id`: ObjectId
- `receiptNumber`: String (Unique)
- `invoice`: ObjectId (Ref: Invoice)
- `customer`: ObjectId (Ref: Customer)
- `amount`: Number (Required)
- `paymentMode`: String
- `paymentDate`: Date
- `reference`: String
- `createdAt`, `updatedAt`: Date

### Sales (Existing)
*Note: Currently this model is overloaded with `recordType` (Invoice, Quotation, Return). A normalized approach is recommended above, but this model exists for backwards compatibility.*

---

## 5. Purchase Module

### Supplier (Existing)
*Supports: Supplier Management*
- `_id`: ObjectId
- `supplierCode`: String (Unique)
- `companyName`: String
- `contactPerson`, `email`, `phone`: String
- `gstin`, `city`, `state`: String
- `paymentTerms`: String
- `outstanding`: Number
- `createdAt`, `updatedAt`: Date

### PurchaseRequest (Missing - Required for PurchaseRequestsPage)
*Supports: Internal Requisitions*
- `_id`: ObjectId
- `requestNumber`: String (Unique)
- `requestedBy`: ObjectId (Ref: User)
- `department`: ObjectId (Ref: Department)
- `items`: Array of Objects (product, qty, reason)
- `status`: String ('Pending', 'Approved', 'Rejected')
- `createdAt`, `updatedAt`: Date

### Purchase (Existing)
*Supports: Purchase Orders*
- `_id`: ObjectId
- `purchaseNumber`: String (Required, Unique)
- `supplier`: ObjectId (Ref: Supplier)
- `subtotal`, `taxAmount`, `total`: Number
- `orderDate`, `expectedDate`: Date
- `poStatus`, `deliveryStatus`, `paymentStatus`: String
- `createdAt`, `updatedAt`: Date

### PurchaseItem (Existing)
- `_id`: ObjectId
- `purchase`: ObjectId (Ref: Purchase)
- `product`: ObjectId (Ref: Product)
- `quantity`, `rate`: Number
- `createdAt`, `updatedAt`: Date

### GoodsReceiptNote (Missing - Required for PurchaseEntryGRNPage)
*Supports: GRN / Material Inward*
- `_id`: ObjectId
- `grnNumber`: String (Unique)
- `purchase`: ObjectId (Ref: Purchase)
- `supplier`: ObjectId (Ref: Supplier)
- `receivedDate`: Date
- `items`: Array of Objects (product, receivedQty, acceptedQty, rejectedQty)
- `warehouse`: ObjectId (Ref: Warehouse)
- `status`: String
- `createdAt`, `updatedAt`: Date

### PaymentVoucher (Missing - Required for PaymentsPayablesPage)
*Supports: Accounts Payable*
- `_id`: ObjectId
- `voucherNumber`: String (Unique)
- `purchase`: ObjectId (Ref: Purchase)
- `supplier`: ObjectId (Ref: Supplier)
- `amount`: Number
- `paymentMode`: String
- `paymentDate`: Date
- `createdAt`, `updatedAt`: Date

---

## 6. Inventory Module

### Product (Existing)
- `_id`: ObjectId
- `sku`: String (Required, Unique)
- `name`: String (Required)
- `category`: ObjectId (Ref: Category)
- `unitPrice`, `stockQuantity`: Number
- `status`: String
- `createdAt`, `updatedAt`: Date

### Category (Existing)
- `_id`: ObjectId
- `code`: String (Required, Unique)
- `name`: String (Required)
- `parentCategory`: ObjectId (Ref: Category, Optional)
- `createdAt`, `updatedAt`: Date

### Warehouse (Existing)
- `_id`: ObjectId
- `code`: String (Required, Unique)
- `name`: String (Required)
- `type`: String
- `address`, `city`, `state`: String
- `manager`: String
- `createdAt`, `updatedAt`: Date

### Inventory (Existing)
*Supports: Stock balances per warehouse*
- `_id`: ObjectId
- `product`: ObjectId (Ref: Product)
- `warehouse`: ObjectId (Ref: Warehouse)
- `quantity`: Number
- `reorderLevel`, `minimumStock`: Number
- `batch`, `location`: String
- `createdAt`, `updatedAt`: Date

### InventoryMovement (Existing)
*Supports: Stock ledgers and history*
- `_id`: ObjectId
- `product`: ObjectId (Ref: Product)
- `transactionType`: String ('IN', 'OUT', 'TRANSFER')
- `quantityIn`, `quantityOut`, `balanceAfter`: Number
- `sourceDestination`: String
- `fromLocation`, `toLocation`: String
- `reference`: String
- `createdAt`, `updatedAt`: Date

---

## 7. Production Module

### Production (Existing)
*Supports: Work Orders and Manufacturing*
- `_id`: ObjectId
- `productionNumber`: String (Required, Unique)
- `order`: ObjectId (Ref: Order)
- `product`: ObjectId (Ref: Product)
- `plannedQuantity`, `producedQuantity`: Number
- `rejectedQuantity`, `reworkQuantity`, `acceptedQuantity`: Number
- `machine`, `operator`, `shift`: String
- `status`: String
- `qualityStatus`: String
- `startDate`, `endDate`: Date
- `createdAt`, `updatedAt`: Date

### Machine / WorkCenter (Missing - Required for MachineAllocationPage)
*Supports: Machine master data*
- `_id`: ObjectId
- `machineCode`: String (Unique)
- `name`: String
- `type`: String
- `capacity`: Number
- `status`: String ('Available', 'Maintenance', 'Down')
- `warehouse`: ObjectId (Ref: Warehouse)
- `createdAt`, `updatedAt`: Date

### QualityInspection (Missing - Required for QualityCheckPage)
*Supports: QC Logs*
- `_id`: ObjectId
- `production`: ObjectId (Ref: Production)
- `product`: ObjectId (Ref: Product)
- `inspector`: ObjectId (Ref: User)
- `inspectionDate`: Date
- `sampleSize`: Number
- `defectsFound`: Number
- `status`: String ('Pass', 'Fail', 'Rework')
- `notes`: String
- `createdAt`, `updatedAt`: Date

---

## 8. Utilities & System

### Notification (Existing)
- `_id`: ObjectId
- `title`, `message`: String
- `recipient`: ObjectId (Ref: User)
- `type`, `priority`, `module`: String
- `read`, `archived`: Boolean
- `createdAt`, `updatedAt`: Date

### Report (Existing)
- `_id`: ObjectId
- `name`: String
- `module`, `reportType`: String
- `dateRange`: Embedded Date Object
- `data`: Mixed (JSON blob of results)
- `generatedBy`: ObjectId (Ref: User)
- `createdAt`, `updatedAt`: Date

### Settings (Existing)
- `_id`: ObjectId
- `ownerType`: String
- `owner`: ObjectId
- `generalSettings`, `securitySettings`, `systemSettings`: Embedded Objects
- `createdAt`, `updatedAt`: Date
