# EventEase
### AWS-Based Scalable Event Management and Booking Platform

EventEase is a full-stack event discovery and booking platform designed to simplify event discovery, event management, and online ticket booking.

The platform provides dedicated functionalities for users, event organizers, and administrators. It combines React, Node.js, Express, MongoDB, and AWS cloud services to deliver an integrated event management experience.

---

## Project Overview

EventEase provides a centralized platform where users can discover events, view event details, book tickets, manage bookings, and receive notifications.

Event organizers can create and manage events, monitor attendees, and access analytics, while administrators can manage platform activities and event listings.

The backend is deployed on Amazon EC2, with Amazon S3 integrated for event poster storage.

## Key Features

### User Module
- User registration and login.
- Browse and discover events.
- View detailed event information.
- Book event tickets.
- Manage bookings and tickets.
- Save favourite events.
- Receive notifications.
- Manage user profiles.

### Organizer Module
- Create and manage events.
- Edit event information.
- Manage event attendees.
- Organizer dashboard.
- Event analytics.

### Administrator Module
- Admin dashboard.
- Event management.
- Review and manage event listings.
- Administrative controls.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| File Upload | Multer |
| Cloud Hosting | Amazon EC2 |
| Cloud Storage | Amazon S3 |
| Cloud Security | AWS IAM |
| AWS Integration | AWS SDK for JavaScript |

---

## AWS Cloud Services

### 1. Amazon EC2 – Application Hosting

The EventEase backend is deployed on an Amazon EC2 instance.

- Instance Name: EventEase-Backend-Linux
- Operating System: Amazon Linux 2023
- Instance Type: t3.micro
- Region: ap-south-1 (Mumbai)
- Runtime Environment: Node.js

### 2. Amazon S3 – Object Storage

Amazon S3 is integrated to store event posters and uploaded images.

Implemented functionality:
- Upload event posters to S3.
- Generate pre-signed URLs for accessing stored objects.
- Delete stored objects when required.
- Support existing local and external image paths.

**S3 Bucket:** `eventease-assets-2026-urvi`

### 3. AWS IAM – Identity and Access Management

An IAM role named `EventEase-EC2-Role` is configured for the EC2 instance.

The application uses IAM-based access through the AWS SDK credential provider mechanism instead of hardcoding AWS access keys.

---

## System Architecture

EventEase follows a three-tier application architecture consisting of the presentation layer, application layer, and data and storage layer.

### AWS Architecture Diagram

```mermaid
flowchart TB
    U["Users / Organizers / Admins"]
    FE["React.js Frontend"]
    EC2["Amazon EC2<br/>Amazon Linux 2023<br/>Node.js + Express"]
    IAM["AWS IAM Role<br/>EventEase-EC2-Role"]
    DB[("MongoDB Database")]
    S3[("Amazon S3<br/>EventEase Assets Bucket")]

    U --> FE
    FE -->|"REST API Requests"| EC2
    EC2 -->|"Database Operations"| DB
    EC2 -->|"Upload / Delete / Retrieve Objects"| S3
    IAM -.->|"AWS Permissions"| EC2
```

### Application Workflow

1. Users interact with the React frontend.
2. Frontend communicates with the Express backend through REST APIs.
3. Backend processes authentication, event management, and booking requests.
4. MongoDB handles application data.
5. Amazon S3 stores event poster images.
6. IAM provides authorized AWS access to the EC2 application.

---

## Application Screenshots

The following screenshots can be added to showcase the working application.

| Module | Screenshot |
|---|---|
| Home / Event Discovery | Add event discovery screenshot |
| User Dashboard | Add user dashboard screenshot |
| Event Details | Add event details screenshot |
| Organizer Dashboard | Add organizer dashboard screenshot |
| Admin Dashboard | Add admin dashboard screenshot |
| Booking Management | Add booking screenshot |

*Screenshots will be added to the repository as project documentation.*

---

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

---

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB connection
- AWS account
- Git

### 1. Clone Repository

```bash
git clone https://github.com/phenomenalforeveryone/EventEase-AWS.git

cd EventEase-AWS
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

Configure the following variables:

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

Configure AWS access securely. For EC2 deployment, use the appropriate IAM instance role.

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

Create a `.env` file:

```env
VITE_API_URL=/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Production Build

```bash
npm run build
```

---

## Security Implementation

The application includes:

- JWT-based authentication.
- Password hashing using bcryptjs.
- Helmet security headers.
- Express rate limiting.
- CORS configuration.
- Request body size limits.
- Environment-based configuration.
- IAM-based AWS access for EC2.

Sensitive environment files and credentials should never be committed to the repository.

---

## Future Enhancements

- Automated cloud deployment pipeline.
- Enhanced monitoring and logging.
- Improved scalability and performance.
- Additional payment gateway integration.
- Enhanced analytics and reporting.

---

## Project Information

**Project Name:** EventEase

**Project Category:** AWS Cloud Computing Capstone Project

**Project Type:** Full-Stack Web Application

**Primary Focus:** Cloud Deployment, Event Management, Online Booking, and AWS Integration.

**GitHub Repository:**  
https://github.com/phenomenalforeveryone/EventEase-AWS

**Branch:** main

---

### EventEase
*Discover Events. Connect. Experience More.*

