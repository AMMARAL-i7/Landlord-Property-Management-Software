# 🏠 Rentify: Smart Property Management Platform

A comprehensive web-based application for landlords, property managers, and tenants to manage rental properties efficiently.

## 🎯 Project Overview

**Rentify** streamlines property management by providing tools for:
- Property & unit management
- Lease agreements with e-signatures
- Automated rent collection
- Maintenance request tracking
- Financial reporting & analytics
- Tenant screening & communication

## 🛠️ Tech Stack

### Frontend
- **React.js** with Vite
- **Tailwind CSS** for styling
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Multer** for file uploads

### Third-Party Integrations
- **Stripe** - Payment processing
- **Cloudinary** - File storage
- **Nodemailer** - Email notifications
- **Socket.io** - Real-time chat

## 📁 Project Structure

```
rentify/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd rentify
```

2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure your environment variables
npm run dev
```

3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

#### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

#### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## 👥 User Roles

1. **Admin** - Full system access
2. **Landlord/Property Manager** - Manage properties, tenants, leases
3. **Tenant** - View lease, pay rent, submit maintenance requests

## 📋 Core Features

### For Landlords
- ✅ Property & unit listing
- ✅ Lease management with e-signature
- ✅ Rent collection & tracking
- ✅ Tenant screening
- ✅ Maintenance request management
- ✅ Financial reports & analytics
- ✅ Document management

### For Tenants
- ✅ Online rent payment
- ✅ Maintenance request submission
- ✅ Lease document access
- ✅ Profile management
- ✅ Landlord communication

### Admin Panel
- ✅ User management
- ✅ Role & permission control
- ✅ System analytics
- ✅ Configuration settings

## 🔐 Security Features

- JWT-based authentication
- Password encryption with bcrypt
- Role-based access control (RBAC)
- Input validation & sanitization
- Rate limiting
- CORS protection
- Data encryption

## 📱 API Documentation

API documentation will be available at `/api-docs` when running in development mode.

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist folder
```

### Backend (Render/Railway/Heroku)
```bash
cd backend
# Follow platform-specific deployment guide
```

### Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Configure network access
- Update connection string in .env

## 📈 Future Enhancements

- 📱 Mobile app (React Native)
- 🌍 Multi-language support
- 🤖 AI chatbot for FAQs
- 📧 SMS notifications
- 🔌 IoT integration (smart locks/meters)
- 📊 Advanced analytics & reporting

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 📧 Contact

For questions or support, please contact [your-email@example.com]

---

**Built with ❤️ by Rentify Team**
