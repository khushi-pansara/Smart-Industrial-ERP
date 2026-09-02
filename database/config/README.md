# Database Configuration

This folder details the connection specifications and configuration standards for the Smart-Industrial-ERP MongoDB database.

## Connection Architecture

The application connects to MongoDB using **Mongoose** (ODM). 

The connection logic resides in `backend/config/db.js`.

### Environment Variables

The database connection relies on the following environment variable defined in the backend `.env` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/smart-industrial-erp
```

- **Production:** In production, this should point to a MongoDB Atlas cluster URI (e.g., `mongodb+srv://<user>:<password>@cluster0.mongodb.net/smart-industrial-erp?retryWrites=true&w=majority`).
- **Development:** Defaults to `mongodb://127.0.0.1:27017/smart-industrial-erp` if no `.env` variable is set.

### Error Handling & Resilience

The backend is configured to handle connection failures gracefully:
- It uses a `serverSelectionTimeoutMS` of 5000ms.
- If the connection fails, it catches the error, logs a warning (`"MongoDB connection failed. Continuing in local development mode..."`), and allows the Express server to continue running. 
- This ensures the UI remains accessible for development purposes even if the database container/service fails to start, though API calls requiring data will naturally fail.

## Next Steps for Production

1. Implement proper Connection Pooling in `db.js`.
2. Configure replica set monitoring.
3. Enable strict query validations.
