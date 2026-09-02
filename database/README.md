# Smart-Industrial-ERP Database Architecture

This directory contains the complete database design, schema definitions, and relationship mappings for the Smart-Industrial-ERP project. It serves as the source of truth for all database-related structure required to support the actual frontend pages and functionality.

## Directory Structure

- **`/schema/`**: Contains the core design documents.
  - `database-schema.md`: Detailed field-level schemas for all collections (both existing backend models and missing models required by the frontend).
  - `relationships.md`: Maps out Entity-Relationship architectures between the collections.
  - `page-database-coverage.md`: Provides a strict mapping of every frontend page/sub-page to the exact database collections required to power it.
- **`/seed/`**: Contains guidelines and structures for inserting initial data.
- **`/config/`**: Contains documentation for database connection management.

## Note on Implementation

The documentation here represents the **complete** required architecture to support the frontend application. 

Currently, some backend models exist and align with this documentation, while other models described in `database-schema.md` (such as `Lead`, `Opportunity`, `Quotation`, `Invoice`, `Machine`, etc.) represent the missing support needed to complete the application. 
