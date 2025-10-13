# System Architecture & Flows

## System Architecture
```mermaid
flowchart TD
    subgraph Client["Client Applications"]
        Web["Web Application"]
        Mobile["Mobile Apps"]
    end

    subgraph AWS["AWS Cloud Services"]
        direction TB
        APIG["API Gateway"]
        
        subgraph Compute["Compute Layer"]
            Lambda["Lambda Function"]
            Express["Express.js API"]
        end
        
        subgraph Auth["Authentication"]
            Cognito["AWS Cognito"]
            JWT["JWT Service"]
        end
        
        subgraph Storage["Storage Layer"]
            S3["AWS S3"]
            MongoDB[(MongoDB Atlas)]
        end
        
        subgraph AI["AI Services"]
            Rekog["AWS Rekognition"]
        end
        
        subgraph Security["Security Layer"]
            Secrets["AWS Secrets Manager"]
            IAM["IAM Roles/Policies"]
        end
    end

    Client --> |HTTPS| APIG
    APIG --> |Proxy| Lambda
    Lambda --> |Hosts| Express
    
    Express --> |User Auth| Auth
    Express --> |Image Storage| S3
    Express --> |Data Storage| MongoDB
    Express --> |Image Analysis| Rekog
    Express --> |Secrets| Security
    
    style Client fill:#f9f,stroke:#333,stroke-width:2px
    style AWS fill:#ff9,stroke:#333,stroke-width:2px
    style Auth fill:#9f9,stroke:#333,stroke-width:2px
    style Storage fill:#99f,stroke:#333,stroke-width:2px
    style AI fill:#f99,stroke:#333,stroke-width:2px
    style Security fill:#9ff,stroke:#333,stroke-width:2px
```

## Authentication Flow
```mermaid
sequenceDiagram
    participant Client as 🌐 Client
    participant API as 🚀 API Gateway
    participant Auth as 🔐 Auth Service
    participant Cognito as ☁️ AWS Cognito
    participant DB as 💾 MongoDB

    %% Registration Flow
    rect rgb(191, 223, 255)
        Note over Client,DB: User Registration Process
        Client->>+API: POST /auth/signup
        API->>+Auth: Forward Registration
        Auth->>+Cognito: Create User Account
        Cognito-->>-Auth: User Created
        Auth->>+DB: Create User Record
        DB-->>-Auth: Record Created
        Auth-->>-API: Registration Success
        API-->>-Client: 🎉 Account Created
        Cognito->>Client: 📧 Verification Email
    end

    %% Email Verification
    rect rgb(200, 250, 205)
        Note over Client,DB: Email Verification
        Client->>+API: POST /auth/confirm-user
        API->>+Auth: Verify Code
        Auth->>+Cognito: Confirm User
        Cognito-->>-Auth: User Confirmed
        Auth->>+DB: Update Status
        DB-->>-Auth: Status Updated
        Auth-->>-API: Verification Success
        API-->>-Client: ✅ Email Verified
    end

    %% Login Flow
    rect rgb(255, 228, 196)
        Note over Client,DB: Login Process
        Client->>+API: POST /auth/signin
        API->>+Auth: Authenticate
        Auth->>+Cognito: Verify Credentials
        Cognito-->>-Auth: Tokens Generated
        Auth->>+DB: Get User Profile
        DB-->>-Auth: User Data
        Auth-->>-API: Auth Success + Data
        API-->>-Client: 🔑 JWT + User Profile
    end
```

## Image Processing Flow
```mermaid
sequenceDiagram
    participant Client as 🌐 Client
    participant API as 🚀 API Gateway
    participant S3 as 📦 AWS S3
    participant Proc as 🖼️ Image Processor
    participant AI as 🤖 Rekognition
    participant DB as 💾 MongoDB

    %% Image Upload Process
    rect rgb(191, 223, 255)
        Note over Client,DB: Secure Upload Process
        Client->>+API: 1. GET /media/generate-signed-url
        API->>+S3: Generate Pre-signed URL
        S3-->>-API: URL Generated
        API-->>-Client: Return Signed URL
        Client->>S3: 2. Direct Upload to S3
        S3-->>Client: Upload Confirmation
    end

    %% Image Processing
    rect rgb(200, 250, 205)
        Note over Client,DB: Image Processing
        Client->>+API: 3. POST /image/process-image
        API->>+S3: Fetch Original Image
        S3-->>-API: Raw Image
        API->>+Proc: Process Image
        Note right of Proc: Resize, Optimize, Convert
        Proc-->>-API: Processed Image
        API->>S3: Store Processed Image
        API-->>-Client: Return Processed URL
    end

    %% AI Analysis
    rect rgb(255, 228, 196)
        Note over Client,DB: AI Analysis
        Client->>+API: 4. POST /image/ai-recognition
        API->>+S3: Fetch Image
        S3-->>-API: Image Data
        API->>+AI: Analyze Image
        AI-->>-API: Analysis Results
        API->>+DB: Store Results
        DB-->>-API: Confirmation
        API-->>-Client: Return Analysis
    end
```

## Data Flow
```mermaid
flowchart TD
    subgraph Input["Input Sources"]
        Upload["File Upload"]
        URL["Image URL"]
    end

    subgraph Processing["Processing Pipeline"]
        Validate["Validation"]
        Transform["Image Transform"]
        Analyze["AI Analysis"]
    end

    subgraph Storage["Data Storage"]
        S3["S3 Bucket"]
        Metadata["MongoDB"]
    end

    subgraph Output["Client Response"]
        ProcessedURL["Processed Image URL"]
        AIResults["Analysis Results"]
        Error["Error Response"]
    end

    Input --> Validate
    Validate --> Transform
    Transform --> Analyze
    
    Transform --> S3
    Analyze --> Metadata
    
    S3 --> ProcessedURL
    Metadata --> AIResults
    Validate --> Error
    
    style Input fill:#f9f,stroke:#333,stroke-width:2px
    style Processing fill:#ff9,stroke:#333,stroke-width:2px
    style Storage fill:#99f,stroke:#333,stroke-width:2px
    style Output fill:#9f9,stroke:#333,stroke-width:2px
```
