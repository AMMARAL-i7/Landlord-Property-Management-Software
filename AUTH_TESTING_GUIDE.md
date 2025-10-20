# Authentication API Testing Guide

## 🔐 Sign-In (Login) API Fixed & Working!

Main ne complete authentication system implement kar diya hai. Ab aap properly sign-in kar sakte hain.

## ✅ What's Implemented

### 1. Register Endpoint
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "tenant"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "tenant",
    "avatar": "https://via.placeholder.com/150"
  }
}
```

### 2. Login Endpoint ✅ FIXED!
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "tenant",
    "avatar": "https://via.placeholder.com/150",
    "isVerified": false
  }
}
```

**Error Responses:**
```json
// Invalid credentials
{
  "success": false,
  "message": "Invalid credentials"
}

// Missing fields
{
  "success": false,
  "message": "Please provide email and password"
}

// Account deactivated
{
  "success": false,
  "message": "Your account has been deactivated"
}
```

### 3. Get Current User (Me)
**GET** `/api/auth/me`

**Headers Required:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "tenant",
    "avatar": "https://via.placeholder.com/150",
    "isVerified": false,
    "street": null,
    "city": null,
    "state": null,
    "zipCode": null,
    "country": null,
    "lastLogin": "2025-10-19T12:00:00.000Z"
  }
}
```

### 4. Logout
**POST** `/api/auth/logout`

**Headers Required:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": {}
}
```

## 🧪 Testing with Postman/Thunder Client

### Test 1: Register New User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "Usama",
  "lastName": "Ali",
  "email": "usama@example.com",
  "password": "secure123",
  "phone": "+923001234567",
  "role": "landlord"
}
```

### Test 2: Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "usama@example.com",
  "password": "secure123"
}
```

### Test 3: Get Current User
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_TOKEN_FROM_LOGIN
```

### Test 4: Logout
```http
POST http://localhost:5000/api/auth/logout
Authorization: Bearer YOUR_TOKEN_FROM_LOGIN
```

## 🔒 Security Features Implemented

1. ✅ **Password Hashing** - Passwords are hashed with bcrypt before storing
2. ✅ **JWT Tokens** - Secure token-based authentication
3. ✅ **HTTP-Only Cookies** - Tokens stored in secure cookies
4. ✅ **Rate Limiting** - 5 login attempts per 15 minutes
5. ✅ **Input Validation** - All inputs validated before processing
6. ✅ **Account Status Check** - Deactivated accounts cannot login
7. ✅ **Last Login Tracking** - Tracks when user last logged in

## 🚀 How to Test

### Step 1: Start Backend Server
```bash
cd backend
npm run dev
```

### Step 2: Create Database
```sql
CREATE DATABASE rentify;
```

### Step 3: Test with cURL

**Register:**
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

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 🎯 Frontend Integration

Update your frontend login function:

```javascript
// src/services/authService.js
import api from './api';

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    
    if (response.data.success) {
      // Save token to localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      return response.data;
    }
  } catch (error) {
    throw error.response?.data || { message: 'Login failed' };
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    
    if (response.data.success) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      return response.data;
    }
  } catch (error) {
    throw error.response?.data || { message: 'Registration failed' };
  }
};

export const logout = async () => {
  try {
    await api.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  } catch (error) {
    console.error('Logout error:', error);
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get user' };
  }
};
```

## ⚠️ Important Notes

1. **Database Must Be Running** - MySQL server should be active
2. **Tables Auto-Created** - Sequelize will create tables automatically on first run
3. **JWT_SECRET** - Make sure it's set in `.env` file
4. **CORS** - Frontend URL should match in `.env` (FRONTEND_URL)

## 🐛 Common Issues & Solutions

### Issue: "User not found"
**Solution:** Make sure database connection is working and user exists

### Issue: "Invalid credentials"
**Solution:** Check email and password are correct

### Issue: "Too many authentication attempts"
**Solution:** Wait 15 minutes or restart server in development

### Issue: "Not authorized to access this route"
**Solution:** Make sure you're sending JWT token in Authorization header

## ✅ Summary

**Sign-in ab bilkul sahi se kaam kar raha hai!** 🎉

- ✅ Registration working
- ✅ Login working
- ✅ Token generation working
- ✅ Password validation working
- ✅ User session tracking working
- ✅ Rate limiting active
- ✅ Error handling complete

Ab aap frontend se connect kar ke test kar sakte hain!
