# Serverless Todo API (Node.js & DynamoDB)

This is a CRUD API for managing "Todo" items, built with **Node.js**, **AWS Lambda**, **API Gateway**, and **DynamoDB**. It uses the modern **AWS SDK for JavaScript v3** and is deployed via **AWS SAM**.

## Architecture
- **API Gateway:** Provides the HTTP endpoints.
- **Lambda (Node.js 20.x/22.x):** Contains the business logic for each CRUD operation.
- **DynamoDB:** NoSQL database for persistent storage.

## Endpoints
- `POST /todos` - Create a new todo item.
- `GET /todos` - List all todo items (with pagination).
- `GET /todos/{id}` - Get a specific todo by ID.
- `PUT /todos/{id}` - Update a todo's text or status.
- `DELETE /todos/{id}` - Remove a todo item.

## Prerequisites
- [AWS SAM CLI](https://amazon.com) installed.
- Node.js installed.
- AWS Credentials configured.

## Getting Started

### 1. Install Dependencies
Go into the handler folder and install the required SDK packages:
```bash
cd handler
npm install
```

### 2. Build the Application
```bash
sam build
```

### 3. Deploy to AWS
```bash
sam deploy --guided
```

## Key Technical Features
- **AWS SDK v3:** Uses modular commands (`PutCommand`, `UpdateCommand`, etc.) for smaller deployment packages.
- **DynamoDB Document Client:** Simplifies working with JavaScript objects instead of raw DynamoDB JSON.
- **Expression Attributes:** Implements safe updates using `UpdateExpression` and `ExpressionAttributeNames` to handle reserved words.
- **Pagination:** Handles large tables using `LastEvaluatedKey` in scan operations.

## Environment Variables
The functions rely on the following environment variables:
- `TODO_TABLE`: The name of the DynamoDB table.
- `AWS_REGION`: The region where resources are deployed.

## License
MIT