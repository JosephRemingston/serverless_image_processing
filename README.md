# Serverless Media Processing API

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Data Flow Diagrams](#data-flow-diagrams)
4. [API Documentation](#api-documentation)
5. [Database Schema](#database-schema)
6. [Security Features](#security-features)
7. [Deployment Guide](#deployment-guide)
8. [Development Setup](#development-setup)

## 🎯 Project Overview

The **Serverless Media Processing API** is a cloud-native application that provides advanced image processing and AI-powered analysis capabilities. It leverages AWS services to deliver a scalable, secure, and efficient solution for handling media files.

### 🚀 Core Features

#### **1. User Management**
- **Secure Authentication:** AWS Cognito integration with JWT tokens
- **Email Verification:** Multi-step registration process
- **Profile Management:** User data and preferences
- **Session Management:** Secure token-based sessions

#### **2. Image Processing**
- **Smart Optimization:** Automatic resizing and compression
- **Format Conversion:** JPEG, PNG, WebP support
- **Quality Control:** Configurable quality settings
- **Batch Processing:** Handle multiple images efficiently

#### **3. AI-Powered Analysis**
- **Object Detection:** AWS Rekognition integration
- **Label Recognition:** Identify objects, scenes, and concepts
- **Confidence Scoring:** Detailed accuracy metrics
- **Metadata Extraction:** Rich image information

#### **4. Data Management**
- **MongoDB Storage:** Scalable document database
- **Processed Image Tracking:** Complete processing history
- **AI Results Storage:** Persistent analysis data
- **User Analytics:** Processing statistics and insights

### 💡 Key Benefits

#### **⚡ Scalability**
- **Serverless Architecture:** Automatic scaling based on demand
- **Concurrent Processing:** Handle multiple requests simultaneously
- **Resource Optimization:** Pay only for actual usage
- **Global Distribution:** AWS infrastructure worldwide

#### **🔒 Security**
- **Multi-Layer Authentication:** JWT + Cognito security
- **Secure File Uploads:** Pre-signed URL protection
- **Data Encryption:** End-to-end encryption
- **Access Control:** Role-based permissions

#### **🎯 Performance**
- **Optimized Processing:** Sharp.js for fast image manipulation
- **AI Acceleration:** AWS Rekognition for instant analysis
- **Efficient Storage:** MongoDB for fast data retrieval
- **Caching Strategy:** Intelligent response caching

## 🏗️ System Architecture

### **High-Level Architecture Diagram**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                    CLIENT LAYER                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                         │
│  │   🌐 Web    │    │  📱 Mobile  │    │ 🔌 API     │                         │
│  │    App      │    │    App      │    │  Client     │                         │
│  └─────────────┘    └─────────────┘    └─────────────┘                         │
│         │                   │                   │                               │
│         └───────────────────┼───────────────────┘                               │
│                             │                                                   │
└─────────────────────────────┼───────────────────────────────────────────────────┘
                              │
┌─────────────────────────────┼───────────────────────────────────────────────────┐
│                           API GATEWAY LAYER                                     │
├─────────────────────────────┼───────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                         │
│  │  🚀 Express │    │  🔐 Auth    │    │    CORS     │                         │
│  │     API     │    │ Middleware  │    │   Handler   │                         │
│  └─────────────┘    └─────────────┘    └─────────────┘                         │
│         │                   │                   │                               │
│         └───────────────────┼───────────────────┘                               │
│                             │                                                   │
└─────────────────────────────┼───────────────────────────────────────────────────┘
                              │
┌─────────────────────────────┼───────────────────────────────────────────────────┐
│                        BUSINESS LOGIC LAYER                                     │
├─────────────────────────────┼───────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐      │
│  │  👤 Auth    │    │  🖼️ Image   │    │  🤖 AI      │    │  📁 Media   │      │
│  │ Controller  │    │ Controller  │    │ Controller  │    │ Controller  │      │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘      │
│         │                   │                   │                   │          │
│         └───────────────────┼───────────────────┼───────────────────┘          │
│                             │                   │                              │
└─────────────────────────────┼───────────────────┼──────────────────────────────┘
                              │                   │
┌─────────────────────────────┼───────────────────┼──────────────────────────────┐
│                        AWS CLOUD SERVICES                                       │
├─────────────────────────────┼───────────────────┼──────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐      │
│  │  🔑 AWS     │    │   ☁️ AWS    │    │  🧠 AWS     │    │  🔒 Secrets │      │
│  │  Cognito    │    │     S3      │    │Rekognition  │    │  Manager    │      │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘      │
│         │                   │                   │                   │          │
│         └───────────────────┼───────────────────┼───────────────────┘          │
│                             │                   │                              │
└─────────────────────────────┼───────────────────┼──────────────────────────────┘
                              │                   │
┌─────────────────────────────┼───────────────────┼──────────────────────────────┐
│                           DATA LAYER                                            │
├─────────────────────────────┼───────────────────┼──────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐      │
│  │  👤 User    │    │  🖼️ Image   │    │  🤖 AI      │    │  🗄️ MongoDB │      │
│  │   Model     │    │   Model     │    │   Model     │    │             │      │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘      │
│         │                   │                   │                   │          │
│         └───────────────────┼───────────────────┼───────────────────┘          │
│                             │                   │                              │
└─────────────────────────────┴───────────────────┴──────────────────────────────┘
```

### **Component Architecture**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                    API LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                         │
│  │  📋 Routes  │    │  🛡️ Middle │    │  🎮 Control │                         │
│  │             │    │    ware     │    │    lers     │                         │
│  └─────────────┘    └─────────────┘    └─────────────┘                         │
│         │                   │                   │                               │
│         └───────────────────┼───────────────────┘                               │
│                             │                                                   │
└─────────────────────────────┼───────────────────────────────────────────────────┘
                              │
┌─────────────────────────────┼───────────────────────────────────────────────────┐
│                                SERVICE LAYER                                    │
├─────────────────────────────┼───────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐      │
│  │  🔐 Auth    │    │  🖼️ Image   │    │  🤖 AI      │    │  💾 Storage │      │
│  │  Service    │    │  Service    │    │  Service    │    │  Service    │      │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘      │
│         │                   │                   │                   │          │
│         └───────────────────┼───────────────────┼───────────────────┘          │
│                             │                   │                              │
└─────────────────────────────┼───────────────────┼──────────────────────────────┘
                              │                   │
┌─────────────────────────────┼───────────────────┼──────────────────────────────┐
│                              EXTERNAL SERVICES                                  │
├─────────────────────────────┼───────────────────┼──────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐      │
│  │   ☁️ AWS    │    │  🗄️ MongoDB │    │  🔑 Cognito │    │  🧠 Rekogni │      │
│  │  Services   │    │             │    │             │    │    tion     │      │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘      │
│         │                   │                   │                   │          │
│         └───────────────────┼───────────────────┼───────────────────┘          │
│                             │                   │                              │
└─────────────────────────────┴───────────────────┴──────────────────────────────┘
```

## 🔄 Data Flow Diagrams

### **1. User Authentication Flow**

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Client  │    │   API   │    │ Cognito │    │ MongoDB │    │   JWT   │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │              │              │              │              │
     │  1. Signup   │              │              │              │
     │ ──────────► │              │              │              │
     │              │              │              │              │
     │              │ 2. Create    │              │              │
     │              │ ──────────► │              │              │
     │              │ User Account │              │              │
     │              │              │              │              │
     │              │              │ 3. Send      │              │
     │              │              │ ──────────► │              │
     │              │              │ Email       │              │
     │              │              │              │              │
     │ 4. Confirm   │              │              │              │
     │ ──────────► │              │              │              │
     │              │              │              │              │
     │              │ 5. Confirm   │              │              │
     │              │ ──────────► │              │              │
     │              │ Registration │              │              │
     │              │              │              │              │
     │              │              │              │ 6. Create    │
     │              │              │              │ ──────────► │
     │              │              │              │ User Record │
     │              │              │              │              │
     │ 7. Success   │              │              │              │
     │ ◄────────── │              │              │              │
     │              │              │              │              │
     │              │              │              │              │
     │ 8. Signin    │              │              │              │
     │ ──────────► │              │              │              │
     │              │              │              │              │
     │              │ 9. Auth     │              │              │
     │              │ ──────────► │              │              │
     │              │ User        │              │              │
     │              │              │              │              │
     │              │              │ 10. Return   │              │
     │              │ ◄────────── │              │              │
     │              │ Tokens      │              │              │
     │              │              │              │              │
     │              │              │              │ 11. Fetch    │
     │              │              │              │ ◄────────── │
     │              │              │              │ User Data   │
     │              │              │              │              │
     │              │              │              │              │ 12. Generate
     │              │              │              │              │ ◄──────────
     │              │              │              │              │ JWT Token
     │              │              │              │              │
     │ 13. Return   │              │              │              │
     │ ◄────────── │              │              │              │
     │ JWT + Data   │              │              │              │
     │              │              │              │              │
```

### **2. Image Processing Flow**

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Client  │    │   API   │    │   S3    │    │  Sharp  │    │ MongoDB │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │              │              │              │              │
     │ 1. Get URL   │              │              │              │
     │ ──────────► │              │              │              │
     │              │              │              │              │
     │              │ 2. Generate  │              │              │
     │              │ ──────────► │              │              │
     │              │ Pre-signed  │              │              │
     │              │ URL         │              │              │
     │              │              │              │              │
     │              │              │ 3. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ URL         │              │              │
     │              │              │              │              │
     │ 4. Return    │              │              │              │
     │ ◄────────── │              │              │              │
     │ URL          │              │              │              │
     │              │              │              │              │
     │ 5. Upload    │              │              │              │
     │ ──────────► │              │              │              │
     │ File         │              │              │              │
     │              │              │              │              │
     │ 6. Process   │              │              │              │
     │ ──────────► │              │              │              │
     │ Image        │              │              │              │
     │              │              │              │              │
     │              │ 7. Fetch     │              │              │
     │              │ ──────────► │              │              │
     │              │ Original     │              │              │
     │              │ Image        │              │              │
     │              │              │              │              │
     │              │              │ 8. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ Image        │              │              │
     │              │              │              │              │
     │              │ 9. Process   │              │              │
     │              │ ──────────► │              │              │
     │              │ (Resize/     │              │              │
     │              │ Compress)    │              │              │
     │              │              │              │              │
     │              │              │ 10. Return   │              │
     │              │ ◄────────── │              │              │
     │              │ Processed    │              │              │
     │              │ Image        │              │              │
     │              │              │              │              │
     │              │              │              │ 11. Save     │
     │              │              │              │ ──────────► │
     │              │              │              │ Record      │
     │              │              │              │              │
     │ 12. Return   │              │              │              │
     │ ◄────────── │              │              │              │
     │ Processed    │              │              │              │
     │ Image        │              │              │              │
     │              │              │              │              │
```

### **3. AI Recognition Flow**

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Client  │    │   API   │    │   S3    │    │Rekogni │    │ MongoDB │
│         │    │         │    │         │    │ tion   │    │         │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │              │              │              │              │
     │ 1. Analyze   │              │              │              │
     │ ──────────► │              │              │              │
     │ Image        │              │              │              │
     │              │              │              │              │
     │              │ 2. Fetch     │              │              │
     │              │ ──────────► │              │              │
     │              │ Image File   │              │              │
     │              │              │              │              │
     │              │              │ 3. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ Image        │              │              │
     │              │              │              │              │
     │              │ 4. Analyze   │              │              │
     │              │ ──────────► │              │              │
     │              │ Image        │              │              │
     │              │              │              │              │
     │              │              │ 5. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ Labels &     │              │              │
     │              │ Confidence   │              │              │
     │              │              │              │              │
     │              │              │              │ 6. Save      │
     │              │              │              │ ──────────► │
     │              │              │              │ Results     │
     │              │              │              │              │
     │ 7. Return    │              │              │              │
     │ ◄────────── │              │              │              │
     │ AI Analysis  │              │              │              │
     │ Data         │              │              │              │
     │              │              │              │              │
```

### **4. Byte Array Conversion Flow**

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Client  │    │   API   │    │ Multer  │    │  Sharp  │    │ Buffer  │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │              │              │              │              │
     │ 1. Convert   │              │              │              │
     │ ──────────► │              │              │              │
     │ to Bytes     │              │              │              │
     │              │              │              │              │
     │              │ 2. Handle    │              │              │
     │              │ ──────────► │              │              │
     │              │ File Upload  │              │              │
     │              │              │              │              │
     │              │              │ 3. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ File Buffer  │              │              │
     │              │              │              │              │
     │              │ 4. Extract   │              │              │
     │              │ ──────────► │              │              │
     │              │ Metadata     │              │              │
     │              │              │              │              │
     │              │              │ 5. Return    │              │
     │              │ ◄────────── │              │              │
     │              │ Metadata     │              │              │
     │              │              │              │              │
     │              │ 6. Convert   │              │              │
     │              │ ──────────► │              │              │
     │              │ to Byte      │              │              │
     │              │ Array        │              │              │
     │              │              │              │              │
     │              │              │              │ 7. Return    │
     │              │              │              │ ◄────────── │
     │              │              │              │ Byte Array  │
     │              │              │              │              │
     │ 8. Return    │              │              │              │
     │ ◄────────── │              │              │              │
     │ Byte Array   │              │              │              │
     │ + Metadata   │              │              │              │
     │              │              │              │              │
```

### **5. Error Handling Flow**

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Client  │    │   API   │    │ Middle  │    │ Control │    │ Database│
│         │    │         │    │  ware   │    │   ler   │    │         │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │ 1. API       │              │              │              │
     │ ──────────► │              │              │              │
     │ Request      │              │              │              │
     │              │              │              │              │
     │              │ 2. Validate  │              │              │
     │              │ ──────────► │              │              │
     │              │ Request      │              │              │
     │              │              │              │              │
     │              │              │ 3a. Error    │              │
     │              │              │ ──────────► │              │
     │              │              │ (400)       │              │
     │              │              │              │              │
     │ 4a. Return   │              │              │              │
     │ ◄────────── │              │              │              │
     │ 400 Error    │              │              │              │
     │              │              │              │              │
     │              │              │ 3b. Valid    │              │
     │              │              │ ──────────► │              │
     │              │              │ Request      │              │
     │              │              │              │              │
     │              │              │              │ 4b. Process  │              │
     │              │              │              │ ──────────► │              │
     │              │              │              │ Request      │              │
     │              │              │              │              │              │
     │              │              │              │ 5b. Error    │              │
     │              │              │              │ ──────────► │              │
     │              │              │              │ (500)       │              │
     │              │              │              │              │              │
     │ 6b. Return   │              │              │              │              │
     │ ◄────────── │              │              │              │              │
     │ 500 Error    │              │              │              │              │
     │              │              │              │              │              │
     │              │              │              │ 5c. Success  │              │
     │              │              │              │ ──────────► │              │
     │              │              │              │ Save Data    │              │
     │              │              │              │              │              │
     │ 6c. Return   │              │              │              │              │
     │ ◄────────── │              │              │              │              │
     │ Success      │              │              │              │              │
     │ Response     │              │              │              │              │
     │              │              │              │              │              │
```

---

## 📸 **Creating Visual Diagrams**

For better visual representation, you can create proper diagrams using:

### **Recommended Tools:**
1. **Draw.io** (diagrams.net) - Free online diagram tool
2. **Lucidchart** - Professional diagramming
3. **Figma** - Design and diagramming
4. **Miro** - Collaborative whiteboarding
5. **Visio** - Microsoft diagramming tool

### **Diagram Types to Create:**
- **System Architecture** - High-level component overview
- **Data Flow Diagrams** - Request/response flows
- **Database Schema** - Entity relationship diagrams
- **API Flow** - Endpoint interaction flows
- **Deployment Architecture** - Infrastructure diagrams

### **Export Options:**
- PNG/JPEG for documentation
- SVG for web display
- PDF for printing
- Embed in README using: `![Diagram](path/to/diagram.png)`

## 📚 API Documentation

### **Global Response Format**

All API endpoints follow a consistent response format:

#### **✅ Success Response Format**
```json
{
    "statusCode": 200,
    "message": "Operation successful",
    "data": {
        // Response data specific to the endpoint
    }
}
```

#### **❌ Error Response Format**
```json
{
    "statusCode": 400-500,
    "message": "Descriptive error message",
    "data": {
        "requestId": "optional-request-id",
        "details": "Additional error information"
    }
}
```

### **🔐 Authentication Endpoints**

#### **1. User Registration**
- **Endpoint:** `POST /api/auth/signup`
- **Description:** Register a new user account
- **Authentication:** Not required
- **Content-Type:** `application/json`

**Request Body:**
```json
{
    "username": "user@example.com",
    "password": "StrongPassword123!",
    "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Signup successful",
    "data": {
        "UserSub": "xxxx-xxxx-xxxx",
        "UserConfirmed": false,
        "CodeDeliveryDetails": {
            "Destination": "u***@example.com",
            "DeliveryMedium": "EMAIL",
            "AttributeName": "email"
        }
    }
}
```

**Error Responses:**
- `400 Bad Request`: Missing or invalid parameters
- `409 Conflict`: User already exists
- `500 Internal Server Error`: Server error

---

#### **2. Email Confirmation**
- **Endpoint:** `POST /api/auth/confirm-user`
- **Description:** Confirm user registration with verification code
- **Authentication:** Not required
- **Content-Type:** `application/json`

**Request Body:**
```json
{
    "username": "user@example.com",
    "code": "123456"
}
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "User confirmed",
    "data": {
        "UserSub": "xxxx-xxxx-xxxx"
    }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid code or username
- `404 Not Found`: User not found
- `410 Gone`: Code expired

---

#### **3. User Login**
- **Endpoint:** `POST /api/auth/signin`
- **Description:** Authenticate user and get access tokens
- **Authentication:** Not required
- **Content-Type:** `application/json`

**Request Body:**
```json
{
    "username": "user@example.com",
    "password": "StrongPassword123!"
}
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Signin successful",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "user": {
            "id": "64f8a1b2c3d4e5f6a7b8c9d0",
            "username": "user@example.com",
            "email": "user@example.com"
        },
        "cognitoTokens": {
            "accessToken": "cognito.access.token",
            "refreshToken": "cognito.refresh.token",
            "expiresIn": 3600
        }
    }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid login parameters
- `401 Unauthorized`: Invalid credentials
- `403 Forbidden`: User not confirmed
- `404 Not Found`: User not found

---

### **👤 User Management Endpoints**

#### **1. Get User Profile**
- **Endpoint:** `GET /api/user/profile`
- **Description:** Retrieve authenticated user's profile information
- **Authentication:** Required (JWT token)
- **Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "User profile fetched",
    "data": {
        "Username": "user@example.com",
        "UserAttributes": [
            {
                "Name": "email",
                "Value": "user@example.com"
            }
        ]
    }
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `404 Not Found`: User not found

---

### **🖼️ Image Processing Endpoints**

#### **1. Convert Image to Byte Array**
- **Endpoint:** `POST /api/image/convert-to-bytes`
- **Description:** Convert uploaded image to byte array
- **Authentication:** Not required
- **Content-Type:** `multipart/form-data`

**Request Body:**
```
image: <file> (required) - Image file to convert
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Image converted to byte array successfully",
    "data": {
        "originalBytes": [255, 216, 255, 224, 0, 16, 74, 70, 73, 70, 0, 1, ...],
        "byteArrayLength": 12345,
        "imageMetadata": {
            "format": "jpeg",
            "width": 1920,
            "height": 1080,
            "channels": 3,
            "size": 12345,
            "originalName": "image.jpg",
            "mimeType": "image/jpeg"
        }
    }
}
```

**Error Responses:**
- `400 Bad Request`: No image provided or invalid file type
- `500 Internal Server Error`: Processing error

---

#### **2. Convert Image with Processing**
- **Endpoint:** `POST /api/image/convert-with-processing`
- **Description:** Process image and convert to byte array
- **Authentication:** Not required
- **Content-Type:** `multipart/form-data`

**Request Body:**
```
image: <file> (required) - Image file to process
resize: boolean (optional) - Whether to resize image
width: number (optional) - Target width in pixels (default: 1024)
quality: number (optional) - JPEG quality 1-100 (default: 80)
format: string (optional) - Output format (default: 'jpeg')
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Image converted to byte array with processing",
    "data": {
        "originalBytes": [255, 216, 255, ...],
        "processedBytes": [255, 216, 255, ...],
        "originalByteLength": 50000,
        "processedByteLength": 15000,
        "compressionRatio": "70.00",
        "originalMetadata": {
            "format": "jpeg",
            "width": 1920,
            "height": 1080,
            "size": 50000
        },
        "processedMetadata": {
            "format": "jpeg",
            "width": 1024,
            "height": 576,
            "size": 15000
        },
        "processingOptions": {
            "resized": true,
            "targetWidth": 1024,
            "quality": 80,
            "format": "jpeg"
        }
    }
}
```

---

### **🤖 AI Recognition Endpoints**

#### **1. Detect Image Labels**
- **Endpoint:** `POST /api/rekognition/labels`
- **Description:** Perform AI analysis on uploaded image
- **Authentication:** Required (JWT token)
- **Content-Type:** `multipart/form-data`
- **Headers:** `Authorization: Bearer <token>`

**Request Body:**
```
image: <file> (required) - Image file for AI analysis
```

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Labels detected and saved successfully",
    "data": {
        "labels": [
            {
                "Name": "Person",
                "Confidence": 99.5,
                "Instances": [],
                "Parents": []
            },
            {
                "Name": "Outdoor",
                "Confidence": 95.2,
                "Instances": [],
                "Parents": []
            }
        ],
        "dbId": "64f8a1b2c3d4e5f6a7b8c9d0"
    }
}
```

**Error Responses:**
- `400 Bad Request`: No image provided
- `401 Unauthorized`: Missing or invalid token
- `500 Internal Server Error`: AI analysis failed

---

### **📁 Media Management Endpoints**

#### **1. Generate Signed URL**
- **Endpoint:** `GET /api/media/generate-signed-url`
- **Description:** Generate pre-signed S3 URL for direct file upload
- **Authentication:** Required (JWT token)
- **Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
    "statusCode": 200,
    "message": "Signed URL generated",
    "data": {
        "signedUrl": "https://s3-bucket-url...",
        "fileName": "unique_filename.png",
        "uploadKey": "uploads/unique_filename.png"
    }
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `500 Internal Server Error`: Failed to generate URL

## 🗄️ Database Schema

### **MongoDB Collections**

#### **1. User Collection**
```javascript
{
  "_id": ObjectId("64f8a1b2c3d4e5f6a7b8c9d0"),
  "username": "user@example.com",
  "email": "user@example.com",
  "cognitoUserId": "xxxx-xxxx-xxxx",
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

#### **2. AI Recognition Results Collection**
```javascript
{
  "_id": ObjectId("64f8a1b2c3d4e5f6a7b8c9d1"),
  "userId": ObjectId("64f8a1b2c3d4e5f6a7b8c9d0"),
  "imageName": "vacation_photo.jpg",
  "labels": [
    {
      "Name": "Person",
      "Confidence": 99.5,
      "Instances": [],
      "Parents": []
    },
    {
      "Name": "Outdoor",
      "Confidence": 95.2,
      "Instances": [],
      "Parents": []
    }
  ],
  "createdAt": ISODate("2024-01-15T10:30:00Z")
}
```

### **Database Relationships**

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String username
        String email
        String cognitoUserId
        Date createdAt
        Date updatedAt
    }
    
    AI_RECOGNITION {
        ObjectId _id PK
        ObjectId userId FK
        String imageName
        Array labels
        Date createdAt
    }
    
    USER ||--o{ AI_RECOGNITION : "has many"
```

## 🏗️ Project Structure

```
serverless_processing/
├── 📄 API_DOCUMENTATION.md      # Complete API documentation
├── 🚀 index.js                  # Main application entry point
├── 📦 package.json              # Project dependencies
├── 📖 README.md                 # This documentation
├── 🖼️ sample.png               # Sample image for testing
├── ⚙️ vercel.json              # Vercel deployment config
│
├── 🎮 controllors/              # Business logic handlers
│   ├── 🔐 auth.controllor.js    # Authentication logic
│   ├── 🖼️ image.controllor.js   # Image processing
│   ├── 🤖 aiRecognition.controllor.js # AI analysis
│   └── 👤 user.controllor.js    # User management
│
├── 🛡️ middleware/               # Express middleware
│   └── 🔐 auth.middleware.js    # JWT verification
│
├── 🗄️ models/                  # MongoDB schemas
│   ├── 🤖 aiRecognition.model.js # AI results schema
│   └── 👤 user.model.js         # User schema
│
├── 🛣️ routes/                  # API routes
│   ├── 🔐 auth.routes.js        # Authentication routes
│   ├── 🖼️ image.routes.js       # Image processing routes
│   ├── 🤖 aiRecognition.routes.js # AI analysis routes
│   └── 👤 user.routes.js        # User management routes
│
└── 🛠️ utils/                   # Utility functions
    ├── ❌ ApiError.js           # Error handling
    ├── ✅ ApiResponse.js        # Response formatting
    ├── ⚡ asyncHandler.js       # Async error wrapper
    ├── 🔒 aws-secrets.js        # AWS secrets management
    ├── 🔗 mongodb.js            # Database connection
    ├── 📝 logentries.js         # Logging utilities
    ├── 🆔 generateUserId.js     # ID generation
    └── 🔗 urlGenerator.js       # URL utilities
```

## 🔒 Security Features

### **Authentication & Authorization**

#### **1. Multi-Layer Authentication**
- **JWT Tokens:** Secure token-based authentication
- **AWS Cognito:** Enterprise-grade user management
- **Token Expiration:** 1-hour token lifetime
- **Refresh Tokens:** Automatic token renewal

#### **2. Access Control**
- **Role-Based Access:** User-specific permissions
- **Protected Routes:** Middleware-based route protection
- **API Key Management:** Secure credential handling
- **Session Management:** Secure session handling

### **Data Protection**

#### **1. Input Validation**
- **Request Validation:** Comprehensive input sanitization
- **File Type Validation:** Image format verification
- **Size Limits:** 10MB maximum file size
- **Content Validation:** MIME type verification

#### **2. Data Encryption**
- **In-Transit:** HTTPS/TLS encryption
- **At-Rest:** Database encryption
- **Secrets Management:** AWS Secrets Manager
- **Token Encryption:** JWT signature verification

### **API Security**

#### **1. CORS Protection**
```javascript
const corsOptions = {
    origin: '*', // Configure for production
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};
```

#### **2. Rate Limiting**
- **Request Limits:** Per-user rate limiting
- **API Throttling:** Prevent abuse
- **DDoS Protection:** AWS Shield integration

#### **3. Error Handling**
- **Secure Error Messages:** No sensitive data exposure
- **Request Logging:** Comprehensive audit trails
- **Error Monitoring:** Real-time error tracking

## 🚀 Deployment Guide

### **Environment Setup**

#### **1. Prerequisites**
- Node.js ≥ 18.0.0
- MongoDB Atlas account
- AWS Account with required services
- Vercel account (for deployment)

#### **2. AWS Services Configuration**

**AWS Cognito Setup:**
```bash
# Create User Pool
aws cognito-idp create-user-pool \
  --pool-name "serverless-media-processing" \
  --policies "PasswordPolicy={MinimumLength=8,RequireUppercase=true,RequireLowercase=true,RequireNumbers=true,RequireSymbols=true}" \
  --auto-verified-attributes email

# Create User Pool Client
aws cognito-idp create-user-pool-client \
  --user-pool-id <your-user-pool-id> \
  --client-name "serverless-media-client" \
  --no-generate-secret
```

**AWS S3 Setup:**
```bash
# Create S3 Bucket
aws s3 mb s3://serverless-media-processing-upload

# Configure CORS
aws s3api put-bucket-cors --bucket serverless-media-processing-upload --cors-configuration file://cors.json
```

**AWS Secrets Manager:**
```bash
# Store database credentials
aws secretsmanager create-secret \
  --name "serverless-media-processing/db-credentials" \
  --secret-string '{"username":"admin","password":"secure-password"}'
```

#### **3. Environment Variables**

Create `.env` file:
```env
# Server Configuration
PORT=8000
NODE_ENV=production

# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# AWS Configuration
AWS_REGION=ap-south-1
AWS_ACCESSKEY=your-access-key
AWS_SECRETACCESSKEY=your-secret-key

# Cognito Configuration
CLIENT_ID=your-cognito-client-id
CLIENT_SECRET=your-cognito-client-secret

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key

# CORS Configuration
ALLOWED_ORIGINS=https://your-frontend-domain.com
```

### **Deployment Options**

#### **1. Vercel Deployment (Recommended)**

**Deploy to Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Vercel Configuration (`vercel.json`):**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

#### **2. AWS Lambda Deployment**

**Serverless Framework Configuration:**
```yaml
# serverless.yml
service: serverless-media-processing

provider:
  name: aws
  runtime: nodejs18.x
  region: ap-south-1
  environment:
    MONGODB_URI: ${env:MONGODB_URI}
    JWT_SECRET: ${env:JWT_SECRET}

functions:
  api:
    handler: index.handler
    events:
      - http:
          path: /{proxy+}
          method: ANY
          cors: true
```

#### **3. Docker Deployment**

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 8000

CMD ["npm", "start"]
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/serverless
    depends_on:
      - mongo
  
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## 🛠️ Development Setup

### **Local Development Environment**

#### **1. Prerequisites Installation**
```bash
# Install Node.js (v18 or higher)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB (optional for local development)
sudo apt-get install -y mongodb

# Install Git
sudo apt-get install -y git
```

#### **2. Project Setup**
```bash
# Clone the repository
git clone https://github.com/your-username/serverless_processing.git
cd serverless_processing

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

#### **3. Environment Configuration**
```env
# Development Environment Variables
NODE_ENV=development
PORT=8000

# Database (Local MongoDB)
MONGODB_URI=mongodb://localhost:27017/serverless_processing

# AWS Configuration (Use test credentials)
AWS_REGION=ap-south-1
AWS_ACCESSKEY=test-access-key
AWS_SECRETACCESSKEY=test-secret-key

# Cognito (Test User Pool)
CLIENT_ID=test-client-id
CLIENT_SECRET=test-client-secret

# JWT (Development Secret)
JWT_SECRET=dev-secret-key-change-in-production

# CORS (Local Development)
ALLOWED_ORIGINS=http://localhost:3000
```

#### **4. Database Setup**
```bash
# Start MongoDB (if installed locally)
sudo systemctl start mongod

# Or use MongoDB Atlas (recommended)
# Update MONGODB_URI in .env with Atlas connection string
```

#### **5. Running the Application**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start

# Run tests
npm test
```

### **Testing**

#### **1. API Testing with cURL**
```bash
# Test server health
curl http://localhost:8000/

# Test user registration
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"TestPass123!","email":"test@example.com"}'

# Test image upload
curl -X POST http://localhost:8000/api/image/convert-to-bytes \
  -F "image=@sample.png"
```

#### **2. Testing with Postman**
- Import the provided Postman collection
- Set up environment variables
- Run automated tests

### **Code Quality**

#### **1. Linting and Formatting**
```bash
# Install ESLint and Prettier
npm install --save-dev eslint prettier

# Run linting
npm run lint

# Format code
npm run format
```

#### **2. Git Hooks**
```bash
# Install Husky for Git hooks
npm install --save-dev husky

# Setup pre-commit hooks
npx husky install
npx husky add .husky/pre-commit "npm run lint && npm test"
```

### **Monitoring and Logging**

#### **1. Application Monitoring**
```javascript
// Add monitoring middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

#### **2. Error Tracking**
```javascript
// Global error handler
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    statusCode: 500,
    message: 'Internal server error',
    data: { error: error.message }
  });
});
```

---

## 🔗 Frontend Repository
**React Frontend Application:** https://github.com/JosephRemingston/serverless_image_processing_frontend

The frontend provides a complete user interface for:
- User authentication and registration
- Image upload and processing
- AI recognition results visualization
- User profile management
- Processing history and analytics
