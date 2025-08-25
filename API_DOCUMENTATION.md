# API Documentation

Chi tiết về request body và response body của từng API endpoint.

## Authentication

### POST /users/login
**Đăng nhập user**

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "Customer",
      "tokenFanpage": "",
      "tokenMessage": "",
      "scenario": "",
      "products": []
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "Please provide email and password"
}
```

---

### POST /users/register
**Đăng ký user mới (Admin only)**

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "password123",
  "firstName": "New",
  "lastName": "User",
  "tokenFanpage": "",
  "tokenMessage": "",
  "scenario": ""
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
      "username": "newuser",
      "email": "newuser@example.com",
      "firstName": "New",
      "lastName": "User",
      "role": "Customer",
      "tokenFanpage": "",
      "tokenMessage": "",
      "scenario": "",
      "products": []
    }
  },
  "message": "Customer account created successfully"
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "User already exists"
}
```

---

## Users

### GET /users/me
**Lấy thông tin user hiện tại**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "Customer",
      "tokenFanpage": "",
      "tokenMessage": "",
      "scenario": "",
      "products": [
        {
          "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
          "name": "Product 1",
          "price": 100,
          "coupon": 10,
          "description": "Description",
          "link": "https://example.com",
          "byUserName": "john_doe"
        }
      ]
    }
  }
}
```

---

### PUT /users/me
**Cập nhật profile user**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Request Body:**
```json
{
  "firstName": "John Updated",
  "lastName": "Doe Updated",
  "tokenFanpage": "new_fanpage_token",
  "tokenMessage": "new_message_token",
  "scenario": "new_scenario"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John Updated",
      "lastName": "Doe Updated",
      "role": "Customer",
      "tokenFanpage": "new_fanpage_token",
      "tokenMessage": "new_message_token",
      "scenario": "new_scenario",
      "products": []
    }
  }
}
```

---

### GET /users
**Lấy tất cả users (Admin only)**

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": {
    "users": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
        "username": "john_doe",
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "role": "Customer",
        "tokenFanpage": "",
        "tokenMessage": "",
        "scenario": "",
        "products": []
      },
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
        "username": "admin",
        "email": "admin@example.com",
        "firstName": "Admin",
        "lastName": "User",
        "role": "Admin",
        "tokenFanpage": "",
        "tokenMessage": "",
        "scenario": "",
        "products": []
      }
    ]
  }
}
```

---

### GET /users/:id
**Lấy user theo ID (Admin only)**

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "Customer",
      "tokenFanpage": "",
      "tokenMessage": "",
      "scenario": "",
      "products": []
    }
  }
}
```

**Response (404):**
```json
{
  "success": false,
  "error": "User not found"
}
```

---

### PUT /users/:id
**Cập nhật user theo ID (Admin only)**

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "firstName": "Updated First Name",
  "lastName": "Updated Last Name",
  "role": "Admin",
  "tokenFanpage": "updated_fanpage_token",
  "tokenMessage": "updated_message_token",
  "scenario": "updated_scenario"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "Updated First Name",
      "lastName": "Updated Last Name",
      "role": "Admin",
      "tokenFanpage": "updated_fanpage_token",
      "tokenMessage": "updated_message_token",
      "scenario": "updated_scenario",
      "products": []
    }
  }
}
```

---

### DELETE /users/:id
**Xóa user theo ID (Admin only)**

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "deletedUser": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com"
    },
    "deletedProductsCount": 3
  },
  "message": "User and 3 related products deleted successfully"
}
```

---

## Products

### GET /products
**Lấy tất cả products (Public)**

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": {
    "products": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
        "name": "Product 1",
        "price": 100,
        "coupon": 10,
        "description": "Description for product 1",
        "link": "https://example.com/product1",
        "byUserName": "john_doe",
        "createdAt": "2025-08-25T07:30:00.000Z",
        "updatedAt": "2025-08-25T07:30:00.000Z"
      },
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d3",
        "name": "Product 2",
        "price": 200,
        "coupon": 20,
        "description": "Description for product 2",
        "link": "https://example.com/product2",
        "byUserName": "jane_doe",
        "createdAt": "2025-08-25T07:35:00.000Z",
        "updatedAt": "2025-08-25T07:35:00.000Z"
      }
    ]
  }
}
```

---

### GET /products/my
**Lấy products của user hiện tại**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Response (200):**
```json
{
  "success": true,
  "count": 1,
  "data": {
    "products": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
        "name": "My Product",
        "price": 100,
        "coupon": 10,
        "description": "My product description",
        "link": "https://example.com/myproduct",
        "byUserName": "john_doe",
        "createdAt": "2025-08-25T07:30:00.000Z",
        "updatedAt": "2025-08-25T07:30:00.000Z"
      }
    ]
  }
}
```

---

### GET /products/:id
**Lấy product theo ID (Public)**

**Response (200):**
```json
{
  "success": true,
  "data": {
    "product": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
      "name": "Product 1",
      "price": 100,
      "coupon": 10,
      "description": "Description for product 1",
      "link": "https://example.com/product1",
      "byUserName": "john_doe",
      "createdAt": "2025-08-25T07:30:00.000Z",
      "updatedAt": "2025-08-25T07:30:00.000Z"
    }
  }
}
```

**Response (404):**
```json
{
  "success": false,
  "error": "Product not found"
}
```

---

### POST /products
**Tạo product mới**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Request Body:**
```json
{
  "name": "New Product",
  "price": 150,
  "coupon": 15,
  "description": "Description for new product",
  "link": "https://example.com/newproduct"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "product": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d4",
      "name": "New Product",
      "price": 150,
      "coupon": 15,
      "description": "Description for new product",
      "link": "https://example.com/newproduct",
      "byUserName": "john_doe",
      "createdAt": "2025-08-25T07:40:00.000Z",
      "updatedAt": "2025-08-25T07:40:00.000Z"
    },
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "Customer",
      "tokenFanpage": "",
      "tokenMessage": "",
      "scenario": "",
      "products": ["64f8a1b2c3d4e5f6a7b8c9d4"]
    }
  },
  "message": "Product created and added to your list successfully"
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "Name and price are required"
}
```

---

### PUT /products/:id
**Cập nhật product**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Request Body:**
```json
{
  "name": "Updated Product Name",
  "price": 200,
  "coupon": 25,
  "description": "Updated description",
  "link": "https://example.com/updatedproduct"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "product": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
      "name": "Updated Product Name",
      "price": 200,
      "coupon": 25,
      "description": "Updated description",
      "link": "https://example.com/updatedproduct",
      "byUserName": "john_doe",
      "createdAt": "2025-08-25T07:30:00.000Z",
      "updatedAt": "2025-08-25T07:45:00.000Z"
    }
  },
  "message": "Product updated successfully"
}
```

**Response (403):**
```json
{
  "success": false,
  "error": "You can only update your own products"
}
```

---

### DELETE /products/:id
**Xóa product**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Response (403):**
```json
{
  "success": false,
  "error": "You can only delete your own products"
}
```

---

## Chat

### POST /chat/send
**Gửi tin nhắn đến chatbot**

**Headers:**
```
Authorization: Bearer <user_token>
```

**Request Body:**
```json
{
  "user_input": "Xin chào"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user_input": "Xin chào",
    "bot_reply": "Xin chào! Tôi có thể giúp gì cho bạn?",
    "timestamp": "2025-08-25T07:50:00.000Z"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "user_input is required and must be a string"
}
```

**Response (408):**
```json
{
  "success": false,
  "error": "Chatbot service timeout. Please try again."
}
```

**Response (503):**
```json
{
  "success": false,
  "error": "Chatbot service is currently unavailable. Please try again later."
}
```

---

## System

### GET /
**API info**

**Response (200):**
```json
{
  "message": "Chatbot API is running",
  "version": "1.0.0",
  "environment": "development",
  "timestamp": "2025-08-25T07:55:00.000Z",
  "endpoints": {
    "users": "/users",
    "products": "/products",
    "chat": "/chat",
    "health": "/health"
  }
}
```

---

### GET /health
**Health check**

**Response (200):**
```json
{
  "status": "OK",
  "message": "Server is running",
  "environment": "development",
  "timestamp": "2025-08-25T07:55:00.000Z"
}
```

---

## Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Not authorized"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Only customers can create products"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Route /nonexistent not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Server Error"
}
```
