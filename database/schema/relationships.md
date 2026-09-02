# Database Relationships

This document outlines the entity relationship architecture for the Smart-Industrial-ERP database. It includes mappings for both existing models and the new models required to support frontend functionality.

## Core Hierarchy

```mermaid
erDiagram
    COMPANY ||--o{ DEPARTMENT : "has"
    COMPANY ||--o{ EMPLOYEE : "employs"
    COMPANY ||--o{ USER : "has"
    COMPANY ||--o{ WAREHOUSE : "owns"
    
    DEPARTMENT ||--o{ EMPLOYEE : "contains"
    USER ||--|{ EMPLOYEE : "is profile of"
```

## Auth & Permissions (Including Missing Models)

```mermaid
erDiagram
    USER }|--|| ROLE : "has"
    USER }o--o{ ACCESS_REQUEST : "makes"
```

## CRM & Sales (Including Missing Models)

```mermaid
erDiagram
    USER ||--o{ LEAD : "assigned to"
    LEAD ||--o| OPPORTUNITY : "converts to"
    CUSTOMER ||--o{ OPPORTUNITY : "has"
    USER ||--o{ INTERACTION : "logs"
    
    CUSTOMER ||--o{ QUOTATION : "receives"
    QUOTATION ||--o| ORDER : "converts to"
    
    CUSTOMER ||--o{ ORDER : "places"
    ORDER ||--|{ ORDER_ITEM : "contains"
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    
    ORDER ||--o{ INVOICE : "billed via"
    INVOICE ||--o{ PAYMENT_RECEIPT : "paid by"
```

## Purchase (Including Missing Models)

```mermaid
erDiagram
    DEPARTMENT ||--o{ PURCHASE_REQUEST : "raises"
    PURCHASE_REQUEST }|--|| PRODUCT : "requests"
    
    SUPPLIER ||--o{ PURCHASE : "receives PO"
    PURCHASE ||--|{ PURCHASE_ITEM : "contains"
    PRODUCT ||--o{ PURCHASE_ITEM : "ordered in"
    
    PURCHASE ||--o{ GOODS_RECEIPT_NOTE : "fulfilled by"
    GOODS_RECEIPT_NOTE }|--|| WAREHOUSE : "received at"
    
    PURCHASE ||--o{ PAYMENT_VOUCHER : "paid via"
```

## Inventory & Production (Including Missing Models)

```mermaid
erDiagram
    PRODUCT }|--|| CATEGORY : "belongs to"
    PRODUCT ||--o{ INVENTORY : "stocked as"
    WAREHOUSE ||--o{ INVENTORY : "stores"
    
    PRODUCT ||--o{ INVENTORY_MOVEMENT : "moves via"
    
    ORDER ||--o{ PRODUCTION : "triggers"
    PRODUCT ||--o{ PRODUCTION : "manufactured in"
    PRODUCTION }o--|| MACHINE : "runs on"
    
    PRODUCTION ||--o{ QUALITY_INSPECTION : "checked by"
```

## System Wide

```mermaid
erDiagram
    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ REPORT : "generates"
```
