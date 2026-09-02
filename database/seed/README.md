# Database Seeding

This directory is intended for database seed scripts and initial configuration data (e.g., initial Admin User, default Master Data like Units of Measure, standard Roles).

## Recommended Seeding Sequence

Because the database architecture is highly relational, you must seed data in the correct order to maintain referential integrity. 

1. **Master Data & System Defaults**
   - `Settings`
   - `Company`
   - `Category` (for Products)
   - `Warehouse`
   - `Role` *(Missing Collection)*
   
2. **Organization Structure**
   - `Department`
   - `User` (Needs Company reference)
   - `Employee` (Needs Department & User reference)

3. **Core Entities**
   - `Product` (Needs Category reference)
   - `Machine` *(Missing Collection)* (Needs Warehouse reference)

4. **Business Contacts**
   - `Supplier`
   - `Customer`

5. **Operational Data (Optional / Test Data Only)**
   - `Order` -> `OrderItem`
   - `Purchase` -> `PurchaseItem`
   - `Inventory` -> `InventoryMovement`
   - `Production`
   - `Lead` -> `Opportunity` *(Missing Collections)*

*Note: Production environments should only seed Steps 1 and 2 automatically. Steps 3+ should be handled via the application UI or dedicated bulk import scripts.*
