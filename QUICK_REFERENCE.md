# 🚀 Rentify - Quick Reference Card

## 📦 Installation Checklist

- [ ] Install Node.js from https://nodejs.org/
- [ ] Setup MongoDB (Atlas or Local)
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Copy `frontend/.env.example` to `frontend/.env`
- [ ] Run `npm install` in backend folder
- [ ] Run `npm install` in frontend folder

## ⚡ Quick Commands

### Start Development Servers

```powershell
# Backend (Terminal 1)
cd backend
npm run dev

# Frontend (Terminal 2)
cd frontend
npm run dev
```

### Install Dependencies

```powershell
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Build for Production

```powershell
# Frontend
cd frontend
npm run build
```

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **API Test**: http://localhost:5000/api

## 🔑 Environment Variables

### Backend (.env)

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## 📊 Database Models

| Model | Fields |
|-------|--------|
| **User** | firstName, lastName, email, password, phone, role, avatar |
| **Property** | owner, name, address, units, amenities, images |
| **Lease** | property, tenant, landlord, dates, rent, signatures |
| **Payment** | lease, amount, method, status, dueDate |
| **Maintenance** | property, tenant, title, priority, status |

## 🎨 User Roles

- **Admin** - Full system access
- **Landlord** - Manage properties, tenants, leases
- **Tenant** - View lease, pay rent, submit requests

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt

## 📁 Project Structure

```
Rentify/
├── backend/          # Node.js API
│   ├── config/       # Database config
│   ├── middleware/   # Auth, errors, rate limiting
│   ├── models/       # Mongoose schemas
│   └── server.js     # Express server
│
└── frontend/         # React App
    └── src/
        ├── components/  # React components
        ├── pages/       # Page components
        ├── redux/       # State management
        └── services/    # API calls
```

## 🐛 Common Issues

| Problem | Solution |
|---------|----------|
| `npm not recognized` | Install Node.js |
| `MongoDB connection failed` | Check MONGO_URI in .env |
| `Port already in use` | Change PORT in .env |
| `Module not found` | Run `npm install` |

## 📚 Documentation Files

- **README.md** - Project overview & features
- **SETUP_GUIDE.md** - Detailed installation guide
- **GET_STARTED.md** - Step-by-step tutorial
- **PROJECT_STATUS.md** - Current progress
- **QUICK_REFERENCE.md** - This file

## 🎯 Development Workflow

1. Create new branch: `git checkout -b feature-name`
2. Make changes
3. Test locally
4. Commit: `git commit -m "Add feature"`
5. Push: `git push origin feature-name`

## 📞 Support

- Check documentation files
- Review error messages
- Verify environment variables
- Ensure all dependencies installed

---

**Keep this handy while developing! 📌**
