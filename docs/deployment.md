# Deployment Guide

## Prerequisites
- Node.js 14+
- npm or yarn
- Firebase account
- Stripe account
- Git

## Backend Deployment

### 1. Prepare Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=production
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_firebase_sender_id
FIREBASE_APP_ID=your_firebase_app_id
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
JWT_SECRET=your_jwt_secret
```

### 2. Install Dependencies

```bash
cd backend
npm install
```

### 3. Deploy to Heroku

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create Heroku app
heroku create projectwalls-api

# Set environment variables
heroku config:set FIREBASE_PROJECT_ID=your_value
# ... set other env variables

# Deploy
git push heroku main
```

## Frontend Deployment

### Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

## Database Setup

1. Create a Firestore database in Firebase Console
2. Set up security rules
3. Create collections as per the schema

## Monitoring

- Use Firebase Console for backend monitoring
- Set up error logging with Sentry
- Monitor Stripe transactions in Stripe Dashboard

## Continuous Integration

Set up GitHub Actions for automated testing and deployment.
