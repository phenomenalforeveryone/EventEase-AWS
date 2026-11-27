# EventEase
### AWS-Based Scalable Event Management and Booking Platform

<p align="center">
  <strong>Discover Events. Connect. Experience More.</strong>
</p>

EventEase is a full-stack event discovery and booking platform designed to simplify event discovery, event management, and online ticket booking.

The platform provides dedicated functionalities for users, event organizers, and administrators. It combines modern web technologies with AWS cloud infrastructure to deliver an integrated and scalable event management experience.

---

## 🌐 Live Application

**Live Website:** [EventEase – Open Application](http://EventEase-ALB-2094708659.ap-south-1.elb.amazonaws.com)

**GitHub Repository:** [EventEase-AWS](https://github.com/phenomenalforeveryone/EventEase-AWS)

The application is deployed on AWS and accessed through an Amazon Elastic Load Balancer (ALB).

---

## 📌 Project Overview

EventEase provides a centralized platform where users can discover events, view event details, book tickets, manage their bookings, and receive notifications.

Event organizers can create and manage events, monitor attendees, and access analytics, while administrators can manage platform activities and event listings.

The application uses:
- React.js and Vite for the frontend.
- Node.js and Express.js for the backend.
- MongoDB for application data.
- Amazon EC2 for backend deployment.
- Amazon S3 for event poster storage.
- AWS IAM for secure access to AWS resources.

---

## ✨ Key Features

### 👤 User Module
- User registration and login.
- Browse and discover events.
- View detailed event information.
- Book event tickets.
- Manage bookings and tickets.
- Save favourite events.
- Receive notifications.
- Manage user profiles.

### 🎯 Organizer Module
- Create and manage events.
- Edit event information.
- Manage event attendees.
- Organizer dashboard.
- Event analytics.

### 🛡️ Administrator Module
- Admin dashboard.
- Event management.
- Review and manage event listings.
- Administrative controls.

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Styling | CSS |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| API Communication | Axios |
| File Upload | Multer |
| Cloud Hosting | Amazon EC2 |
| Cloud Storage | Amazon S3 |
| Cloud Security | AWS IAM |
| AWS Integration | AWS SDK for JavaScript |

---

## ☁️ AWS Cloud Services

### 1. Amazon EC2 – Application Hosting

The EventEase backend application is deployed on an Amazon EC2 instance.

**Configuration:**
- Instance Name: `EventEase-Backend-Linux`
- Operating System: Amazon Linux 2023
- Instance Type: `t3.micro`
- AWS Region: `ap-south-1` (Mumbai)
- Runtime: Node.js
- Backend Framework: Express.js

Amazon EC2 provides the compute environment for running the EventEase backend application.

### 2. Amazon S3 – Object Storage

Amazon S3 is integrated to store event posters and uploaded images.

**S3 Bucket:** `eventease-assets-2026-urvi`

Implemented functionality:
- Upload event posters to S3.
- Generate pre-signed URLs for accessing stored objects.
- Delete stored objects when required.
- Support existing local and external image paths.

### 3. AWS IAM – Identity and Access Management

An IAM role named `EventEase-EC2-Role` is configured and associated with the EC2 instance.

The application uses IAM-based access through the AWS SDK credential provider mechanism instead of hardcoding AWS access keys.

This allows the EC2 application to access authorized AWS resources securely.

### 4. Amazon Elastic Load Balancing – Application Access

The application is accessed through the following load balancer endpoint:

`EventEase-ALB-2094708659.ap-south-1.elb.amazonaws.com`

The load balancer provides the application entry point for incoming website traffic.

---

## 🏗️ AWS Architecture Diagram

EventEase follows a three-tier application architecture consisting of the presentation layer, application layer, and data and storage layer.

### Architecture Overview

![EventEase AWS Architecture](eventease-architecture.png)

### Application Workflow

1. Users, organizers, and administrators access the EventEase frontend.
2. The React frontend communicates with the backend through REST API requests.
3. The Node.js and Express backend processes authentication, event management, and booking operations.
4. MongoDB handles application data and database operations.
5. Amazon S3 stores event posters and uploaded images.
6. AWS IAM provides authorized access to AWS resources for the EC2 application.
7. The application is accessed through the configured Elastic Load Balancer endpoint.

---

## 📂 Project Structure

```text
EventEase-AWS/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── s3.js
│   │   │
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── s3.service.js
│   │   │
│   │   └── app.js
│   │
│   ├── server.js
│   ├── seedAdmin.js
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
│   ├── public/
│   ├── package.json
│   └── .env.example
│
├── eventease-architecture.png
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm.
- MongoDB connection.
- AWS account.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/phenomenalforeveryone/EventEase-AWS.git

cd EventEase-AWS
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using the provided `.env.example` template.

Configure the following environment variables:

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

For AWS deployment, configure appropriate IAM permissions and use the EC2 instance role.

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

Configure the API base URL according to your local or production deployment setup.

Start the frontend development server:

```bash
npm run dev
```

### 4. Production Build

To generate the frontend production build:

```bash
npm run build
```

---

## 🔐 Security Implementation

The backend incorporates the following security mechanisms:

- JWT-based authentication.
- Password hashing using bcryptjs.
- Helmet security headers.
- Express rate limiting.
- CORS configuration.
- Request body size limits.
- Environment-based configuration.
- IAM-based AWS access for EC2.

**Security Note:** Actual environment files, AWS credentials, passwords, and other sensitive information must never be committed to the GitHub repository.

---

## 🚀 Deployment

The EventEase backend is deployed on Amazon EC2 using Amazon Linux 2023.

Amazon S3 is integrated for event poster storage, while MongoDB is used for application data management.

The application is accessible through the configured Amazon Elastic Load Balancer endpoint.

The frontend uses Vite for production builds.

---

## 🔮 Future Enhancements

- Automated CI/CD deployment pipeline.
- Enhanced application monitoring and logging.
- Improved scalability and performance.
- Additional payment gateway integration.
- Enhanced analytics and reporting.

---

## 📸 Application Screenshots

Screenshots of the following application modules can be added to showcase the working platform:

- Event Discovery Page.
- User Dashboard.
- Event Details Page.
- Organizer Dashboard.
- Admin Dashboard.
- Booking Management.
- User Profile.

---

## 📋 Project Information

| Detail | Information |
|---|---|
| Project Name | EventEase |
| Project Category | AWS Cloud Computing Capstone |
| Project Type | Full-Stack Web Application |
| Frontend | React.js + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB |
| Cloud Platform | Amazon Web Services |
| Repository | EventEase-AWS |
| Primary Focus | Cloud Deployment and Event Management |

---

## 🔗 Project Links

- **Live Application:** http://EventEase-ALB-2094708659.ap-south-1.elb.amazonaws.com
- **GitHub Repository:** https://github.com/phenomenalforeveryone/EventEase-AWS

---

<p align="center">
  <strong>EventEase</strong><br/>
  Discover Events. Connect. Experience More.
</p>
