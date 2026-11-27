# EventEase – AWS-Based Scalable Event Management and Booking Platform

EventEase is a full-stack event discovery and booking platform designed to simplify the process of discovering events, managing event listings, and handling online bookings.

The platform provides dedicated functionalities for users, event organizers, and administrators. It uses a React-based frontend, Node.js and Express backend, MongoDB database, and AWS cloud infrastructure for deployment and file storage.

---

## Project Overview

EventEase aims to provide a centralized platform where users can explore events, book tickets, manage their bookings, and receive notifications.

Event organizers can create and manage events, monitor attendees, and view analytics, while administrators can manage and review platform activities.

The application is deployed on AWS EC2, with Amazon S3 integration for event poster storage.

## Key Features

### User Features
- User registration and login.
- Browse and discover events.
- View detailed event information.
- Book event tickets.
- Manage bookings and tickets.
- Save favourite events.
- Receive notifications.
- Manage user profiles.

### Organizer Features
- Create and manage events.
- Edit event details.
- Manage event attendees.
- View organizer dashboard.
- Access event analytics.

### Administrator Features
- Admin dashboard.
- Event management.
- Review and manage event listings.
- Administrative controls.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| File Upload | Multer |
| Cloud Storage | Amazon S3 |
| Cloud Hosting | Amazon EC2 |
| Cloud SDK | AWS SDK for JavaScript |

## AWS Services and Cloud Implementation

### 1. Amazon EC2
The EventEase backend application is deployed on an Amazon EC2 instance.

- Operating System: Amazon Linux 2023
- Instance Type: t3.micro
- AWS Region: ap-south-1 (Mumbai)
- Application Runtime: Node.js

### 2. Amazon S3
Amazon S3 is integrated for storing event posters and uploaded images.

Implementation includes:
- Uploading event posters to S3.
- Generating pre-signed URLs for accessing stored objects.
- Deleting stored objects when required.
- Supporting existing local and external image paths.

S3 bucket: `eventease-assets-2026-urvi`

### 3. AWS IAM
An IAM role named `EventEase-EC2-Role` is configured for the EC2 instance to provide AWS permissions.

The application uses the AWS SDK credential provider mechanism instead of hardcoding AWS access keys in the application code.

## System Architecture

The application follows a three-tier architecture:

1. Presentation Layer – React frontend.
2. Application Layer – Node.js and Express backend.
3. Data and Storage Layer – MongoDB and Amazon S3.

The frontend communicates with the backend through REST APIs. The backend handles authentication, event management, booking operations, database communication, and S3 file operations.

## Project Structure

```text
EventEase-AWS/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── s3.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── s3.service.js
│   │   └── app.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB connection
- AWS account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/phenomenalforeveryone/EventEase-AWS.git

cd EventEase-AWS
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file using `.env.example` and configure:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

AWS_REGION=ap-south-1
S3_BUCKET=your_s3_bucket_name
```

Configure AWS credentials securely. For EC2 deployment, use the appropriate IAM instance role.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Configure the frontend `.env` file:

```env
VITE_API_URL=/api
```

Start the frontend development server:

```bash
npm run dev
```

For production build:

```bash
npm run build
```

## Security Implementation

The backend includes several security-related mechanisms:

- JWT-based authentication.
- Password hashing using bcryptjs.
- Helmet security headers.
- Express rate limiting.
- CORS configuration.
- Request body size limits.
- Environment-based configuration.
- IAM-based AWS access for EC2.

## Deployment

The backend application is deployed on Amazon EC2 using Amazon Linux 2023.

Amazon S3 is integrated for event poster storage, while MongoDB is used for application data management.

The frontend is built using Vite for production deployment.

## Repository

**GitHub:** https://github.com/phenomenalforeveryone/EventEase-AWS

**Branch:** main

## Project Information

**Project Name:** EventEase

**Project Category:** AWS Cloud Computing Capstone Project

**Project Type:** Full-Stack Web Application

**Primary Focus:** Cloud Deployment, Event Management, Online Booking and AWS Integration

---

*EventEase – Discover Events. Connect. Experience More.*
