# 🚨 Error Detection and Fixing Guide

## 🔍 Common Issues and Solutions

### 1. Database Connection Issues

#### Issue: "ER_NOT_SUPPORTED_AUTH_MODE"
**Solution:**
Run this in MySQL:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '';
```

#### Issue: Database not found
**Solution:**
Create the database:
```sql
CREATE DATABASE rentify;
```

#### Issue: Connection refused
**Solution:**
1. Make sure MySQL is running
2. Check credentials in `backend/.env`

### 2. Environment Variables Issues

#### Issue: JWT_SECRET not set
**Solution:**
In `backend/.env`:
```env
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
```

#### Issue: Database credentials incorrect
**Solution:**
In `backend/.env`:
```env
DB_NAME=rentify
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306
```

### 3. Port Conflicts

#### Issue: Port 5000 or 5173 already in use
**Solution:**
Change ports in `.env` files:
- Backend: `PORT=5001`
- Frontend: Modify `vite.config.js`

### 4. CORS Issues

#### Issue: CORS blocked requests
**Solution:**
Check `FRONTEND_URL` in `backend/.env`:
```env
FRONTEND_URL=http://localhost:5173
```

### 5. Authentication Issues

#### Issue: Login returns no response
**Fixed:** This has been resolved in the current implementation.

#### Issue: Invalid credentials
**Solution:**
1. Make sure user exists in database
2. Check password is correct
3. Verify user account is active

### 6. Frontend Build Issues

#### Issue: PostCSS config error
**Solution:**
Ensure `postcss.config.js` uses ES module format:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## 🛠️ Error Checking Commands

### Check Backend Syntax
```bash
cd backend
node --check server.js
node --check routes/authRoutes.js
node --check middleware/authMiddleware.js
node --check models/User.js
```

### Check Frontend Build
```bash
cd frontend
npm run build -- --mode development
```

### Test Database Connection
```bash
cd backend
node -e "import('./config/db.js').then(({ sequelize }) => sequelize.authenticate().then(() => console.log('✅ Database connection successful')).catch(err => console.log('❌ Database connection failed:', err.message))).catch(err => console.log('❌ Import failed:', err.message))"
```

## 🧪 Testing Authentication

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 📋 Error Logs to Check

### Backend Logs
Look for these in the terminal where you run `npm run dev` in the backend:
- Database connection messages
- Server startup messages
- Error stack traces

### Frontend Logs
Look for these in the browser console:
- Network errors
- JavaScript errors
- API response errors

## 🔧 Quick Fix Commands

### Reset Database Tables
```bash
cd backend
node -e "import('./config/db.js').then(async ({ sequelize }) => { await sequelize.sync({ force: true }); console.log('✅ Database tables reset'); process.exit(0); }).catch(err => { console.log('❌ Error:', err.message); process.exit(1); })"
```

### Clear Node Modules (if dependency issues)
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

### Test All Key Files
```bash
cd backend
echo "Testing backend files..."
node --check server.js && echo "✅ server.js OK" || echo "❌ server.js has errors"
node --check routes/authRoutes.js && echo "✅ authRoutes.js OK" || echo "❌ authRoutes.js has errors"
node --check middleware/authMiddleware.js && echo "✅ authMiddleware.js OK" || echo "❌ authMiddleware.js has errors"
node --check models/User.js && echo "✅ User.js OK" || echo "❌ User.js has errors"

cd ../frontend
echo "Testing frontend build..."
npm run build -- --mode development && echo "✅ Frontend build OK" || echo "❌ Frontend build has errors"
```

## 🎯 What's Working Now

### Backend ✅
- Server starts without errors
- Database connects successfully
- Authentication routes work
- User registration and login
- Password hashing with bcrypt
- JWT token generation
- Error handling with Sequelize

### Frontend ✅
- React app builds successfully
- Login and Register pages work
- API integration with backend
- Token storage in localStorage
- Error handling and display

### Authentication Flow ✅
1. User registers with email/password
2. Password is hashed and stored
3. JWT token is generated
4. Token is sent to frontend
5. Frontend stores token in localStorage
6. User can login with credentials
7. Token is validated on protected routes
8. User can logout and token is cleared

## 🚀 Ready to Run

### Prerequisites
1. MySQL server running
2. Node.js installed
3. Database created

### Quick Start
```bash
# Start MySQL (using XAMPP or similar)

# Backend
cd backend
npm run dev

# Frontend (new terminal)
cd frontend
npm run dev

# Open browser to http://localhost:5173
```

## 📞 Support

If you're still experiencing issues:

1. **Check the console** for specific error messages
2. **Verify all environment variables** are set correctly
3. **Ensure MySQL is running** and accessible
4. **Check that ports 5000 and 5173 are available**
5. **Review the database connection** in `backend/config/db.js`

**Most common fix:** Make sure MySQL is running and the `rentify` database exists!

---

**Last Updated:** $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")