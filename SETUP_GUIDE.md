# 🚀 Rentify - Setup Guide

Follow these steps to get Rentify up and running on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Either:
  - Local installation - [Download here](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas account (free) - [Sign up here](https://www.mongodb.com/cloud/atlas/register)
- **Git** - [Download here](https://git-scm.com/downloads)

## 🛠️ Installation Steps

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Open `.env` and configure the following:

```env
# Required Settings
MONGO_URI=mongodb://localhost:27017/rentify
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/rentify

JWT_SECRET=your_very_secure_random_secret_key_here

# Email Configuration (for Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
```

**Important Notes:**
- For Gmail, you need to use an [App Password](https://support.google.com/accounts/answer/185833)
- Generate a strong JWT secret (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 4: Configure Frontend Environment

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. The default configuration should work for local development:
```env
VITE_API_URL=http://localhost:5000/api
```

## ▶️ Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Option 2: Using VS Code Tasks (Recommended)

1. Open the project in VS Code
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
3. Type "Run Task" and select "Run Both (Backend + Frontend)"

## 🌐 Access the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

## ✅ Verify Installation

1. Open http://localhost:5173 in your browser
2. You should see the Rentify homepage
3. Try registering a new account
4. Check the backend terminal for database connection confirmation

## 🔧 Common Issues & Solutions

### Issue: MongoDB Connection Failed

**Solution:**
- Make sure MongoDB is running locally: `mongod`
- Or check your MongoDB Atlas connection string
- Verify network access in MongoDB Atlas (allow your IP)

### Issue: Port Already in Use

**Solution:**
- Change the port in backend `.env` file:
  ```env
  PORT=5001
  ```
- Update frontend `.env` to match:
  ```env
  VITE_API_URL=http://localhost:5001/api
  ```

### Issue: Email Not Sending

**Solution:**
- For Gmail, enable "Less secure app access" or use App Password
- Check EMAIL_USER and EMAIL_PASS in backend `.env`

## 📦 Optional: Third-Party Integrations

### Cloudinary (File Storage)

1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get your credentials from dashboard
3. Add to backend `.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Stripe (Payment Processing)

1. Create account at [Stripe](https://stripe.com/)
2. Get test API keys from dashboard
3. Add to backend `.env`:
```env
STRIPE_SECRET_KEY=sk_test_...
```
4. Add to frontend `.env`:
```env
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚢 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment instructions.

## 📚 Next Steps

1. ✅ Complete the setup
2. 📖 Read the [API Documentation](./API_DOCS.md)
3. 🎨 Customize the theme in `frontend/tailwind.config.js`
4. 🔐 Configure third-party integrations
5. 🚀 Start building features!

## 💡 Need Help?

- Check the [README.md](./README.md) for project overview
- Review the code documentation
- Create an issue on GitHub

---

**Happy Coding! 🎉**
