# 🚀 Complete Setup & Testing Guide

## ✅ Step-by-Step Instructions to Run Your Application

### Prerequisites
1. Node.js (v16 or higher)
2. MySQL Server (XAMPP recommended for Windows)
3. Git (optional)

### Step 1: Start MySQL Database

#### Option A: Using XAMPP (Recommended for Windows)
1. Download and install XAMPP from https://www.apachefriends.org/
2. Open XAMPP Control Panel
3. Start **Apache** and **MySQL** services
4. Click **Admin** button next to MySQL to open phpMyAdmin
5. Create database:
   ```sql
   CREATE DATABASE rentify;
   ```

#### Option B: Using MySQL Workbench
1. Download from https://dev.mysql.com/downloads/workbench/
2. Start MySQL service
3. Connect and run:
   ```sql
   CREATE DATABASE rentify;
   ```

### Step 2: Configure Environment Variables

#### Backend Configuration
Edit `backend/.env` file:
```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MySQL Database Configuration
DB_NAME=rentify
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30

# Cloudinary (File Storage) - Optional
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe Payment - Optional
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email Configuration - Optional
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@rentify.com

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# File Upload - Optional
MAX_FILE_SIZE=5242880
```

#### Frontend Configuration
Edit `frontend/.env` file:
```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api

# Stripe Public Key - Optional
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key

# Environment
VITE_ENV=development
```

### Step 3: Install Dependencies

#### Backend Dependencies
```bash
cd backend
npm install
```

#### Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 4: Start the Applications

#### Start Backend Server
```bash
cd backend
npm run dev
```

Expected Output:
```
✅ MySQL Database Connected Successfully
📊 Database: rentify
🖥️  Host: localhost:3306
✅ Database tables synchronized
🚀 Server running in development mode on port 5000
```

#### Start Frontend Server (New Terminal)
```bash
cd frontend
npm run dev
```

Expected Output:
```
  VITE v5.4.20  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Test the Application

#### Open Browser
1. Go to: `http://localhost:5173`

#### Test Registration
1. Click "Sign up" link
2. Fill the registration form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Phone: +1234567890
   - Role: Tenant or Landlord
   - Password: password123
   - Confirm Password: password123
3. Click "Create Account"
4. You should be redirected to Dashboard

#### Test Login
1. Click "Sign out" or go to login page
2. Enter credentials:
   - Email: test@example.com
   - Password: password123
3. Click "Sign In"
4. You should be redirected to Dashboard

### Step 6: API Testing (Optional)

#### Using Postman or Thunder Client

**Register User:**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "tenant"
}
```

**Login User:**
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Current User:**
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_JWT_TOKEN_FROM_LOGIN
```

### Troubleshooting Common Issues

#### Issue 1: "ECONNREFUSED" - Database Connection Failed
**Solution:**
1. Make sure MySQL is running
2. Check database credentials in `.env` file
3. Verify database name is "rentify"

#### Issue 2: "ER_NOT_SUPPORTED_AUTH_MODE" - MySQL Authentication Error
**Solution:**
Run this in MySQL:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '';
```

#### Issue 3: Port Already in Use
**Solution:**
Change port in `.env` file:
```env
PORT=5001
```

#### Issue 4: CORS Error
**Solution:**
Check FRONTEND_URL in backend `.env`:
```env
FRONTEND_URL=http://localhost:5173
```

#### Issue 5: Tables Not Created
**Solution:**
1. Make sure NODE_ENV=development in `.env`
2. Restart backend server
3. Sequelize will auto-create tables

### Project Structure

```
Landlord Property Management Software/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── rateLimitMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Lease.js
│   │   ├── Payment.js
│   │   ├── MaintenanceRequest.js
│   │   └── index.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── leaseRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── maintenanceRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── vite.config.js
│   └── package.json
```

### Available API Endpoints

#### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user
- POST `/api/auth/logout` - Logout user

#### Users
- GET `/api/users` - Get all users (Admin)
- GET `/api/users/:id` - Get user by ID
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user (Admin)

#### Properties
- GET `/api/properties` - Get all properties
- POST `/api/properties` - Create property (Landlord)
- GET `/api/properties/:id` - Get property by ID
- PUT `/api/properties/:id` - Update property (Landlord)
- DELETE `/api/properties/:id` - Delete property (Landlord)

### Security Features

1. **Password Encryption** - bcrypt hashing
2. **JWT Authentication** - Token-based auth
3. **Rate Limiting** - Prevent brute force
4. **Input Validation** - Data sanitization
5. **CORS Protection** - Cross-origin restrictions
6. **HTTP Headers** - Security headers with helmet
7. **SQL Injection** - Prevention with Sequelize

### Technologies Used

#### Backend
- Node.js with Express.js
- MySQL with Sequelize ORM
- JWT for authentication
- bcrypt for password hashing
- express-rate-limit for rate limiting

#### Frontend
- React with Vite
- Redux Toolkit for state management
- React Router for navigation
- Tailwind CSS for styling
- Axios for HTTP requests

### Development Commands

#### Backend
```bash
# Start development server
npm run dev

# Start production server
npm start

# Run tests (when implemented)
npm test
```

#### Frontend
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Next Steps for Development

1. **Implement Property CRUD Operations**
   - Create property management UI
   - Connect to backend APIs

2. **Add Tenant Management**
   - Tenant registration and profiles
   - Tenant-landlord communication

3. **Implement Lease Management**
   - Lease creation wizard
   - Digital signatures
   - Renewal notifications

4. **Payment Integration**
   - Stripe payment processing
   - Payment history
   - Late fee calculation

5. **Maintenance Requests**
   - Request submission
   - Status tracking
   - Contractor management

### Support

If you encounter any issues:
1. Check console for error messages
2. Verify all prerequisites are installed
3. Ensure ports 5000 and 5173 are available
4. Check database connection
5. Review environment variables

---

**Happy Coding!** 🚀

Your Landlord Property Management Software is ready for development!