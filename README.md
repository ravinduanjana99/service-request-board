# Service Request Board - Full Stack Intern Assessment

A web app for homeowners to post service requests (plumbing, electrical, etc.) and tradespeople to browse, update status, and close requests.

## 🛠️ Tech Stack

- **Backend**: Node.js + Express + TypeScript + MongoDB Atlas + Mongoose
- **Frontend**: Next.js (App Router) + TypeScript + CSS Modules

## 🚀 Features

- ✅ List all job requests with category & status filters
- ✅ Keyword search across title & description
- ✅ Create new job request with client-side validation
- ✅ View single job details
- ✅ Update job status (Open, In Progress, Closed)
- ✅ Delete a job request
- ✅ REST API with proper HTTP status codes
- ✅ Sample data seeding script

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account – (https://www.mongodb.com/cloud/atlas)

## 🔧 Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd service-request-board

### 2. Backend Setup

cd backend
npm install
cp .env.example .env   # or create .env manually

### 3.Seed database
cd backend
npm run seed

### 4.Frontend setup
cd frontend
npm install
cp .env.local.example .env.local   # or create .env.local manually

### 5.Run development servers
Frontend:
cd frontend
npm run dev
Backend:
cd backend
npm run dev

Open http://localhost:3000





