# E-Commerce Backend API - Deployment Guide

## 🚀 Quick Start

```bash
npm install
npm start
```

## 📋 Prerequisites

- Node.js (v14+)
- MongoDB (v4.4+)
- npm or yarn

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=production
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret_key
CORS_ORIGIN=https://your-frontend-domain.com
```

## 🌐 Deployment Platforms

### Heroku
```bash
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Render
1. Connect your GitHub repository
2. Set environment variables in dashboard
3. Deploy automatically on push

### AWS / Azure / Google Cloud
1. Use Docker or direct deployment
2. Configure environment variables
3. Set up MongoDB Atlas for database

## 📦 Production Checklist

✅ Security
- Helmet for HTTP headers
- CORS configured
- Rate limiting on all routes
- JWT authentication
- Input validation with Joi
- MongoDB injection protection

✅ Performance
- Response compression
- Request/error logging
- Database indexing

✅ Monitoring
- Health check endpoint: `/health`
- Structured logging in `/logs`
- Request tracking

✅ API Documentation
- Swagger UI at `/api-docs`

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Prevents abuse (100 req/15min, 5 login attempts/15min)
- **Bcrypt**: Password hashing (10 rounds)
- **JWT**: Token-based authentication
- **Joi**: Input validation
- **Mongo Sanitize**: SQL injection protection

## 📊 API Endpoints

**Auth**: `/api/auth`
**Products**: `/api/products`
**Cart**: `/api/cart`
**Orders**: `/api/orders`
**Users**: `/api/users` (Admin)
**Docs**: `/api-docs`
**Health**: `/health`

## 🛠️ Scripts

```json
"start": "node server.js"       // Production
"dev": "nodemon server.js"      // Development
```

## 📝 Database Setup

### MongoDB Atlas (Recommended)
1. Create cluster at mongodb.com
2. Whitelist IP addresses
3. Create database user
4. Get connection string
5. Add to MONGO_URI in .env

### Local MongoDB
```bash
mongod --dbpath /data/db
```

## 🔄 CI/CD Integration

Compatible with:
- GitHub Actions
- GitLab CI
- CircleCI
- Jenkins

## 📈 Monitoring

- Logs stored in `/logs` directory
- Health check: `GET /health`
- Request tracking with timestamps

## ⚡ Performance Tips

1. Use MongoDB indexes
2. Enable compression
3. Set up caching (Redis)
4. Use CDN for static files
5. Enable database replica sets

## 🆘 Support

For issues, check:
- Logs in `/logs` directory
- Health endpoint status
- Database connection
- Environment variables

## 📄 License

ISC
