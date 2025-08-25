# Chatbot Backend API

REST API backend cho ứng dụng Chatbot với Node.js, Express và MongoDB.

## Cài đặt

### 1. Clone repository
```bash
git clone <repository-url>
cd chatbot_be
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Cấu hình environment
```bash
cp env.example .env
```

Chỉnh sửa file `.env` với các giá trị phù hợp:
```env
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/chatbot_db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Chatbot Service Configuration
CHAT_URL=https://your-chatbot-service.com/chat
```

### 4. Chạy ứng dụng

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## API Endpoints

- `GET /` - API info
- `GET /health` - Health check
- `POST /users/login` - Đăng nhập
- `POST /users/register` - Đăng ký (Admin only)
- `GET /users/me` - Lấy thông tin user hiện tại
- `GET /products` - Lấy tất cả products
- `POST /products` - Tạo product mới
- `POST /chat/send` - Gửi tin nhắn đến chatbot

## Tạo Admin Account

```bash
npm run create-admin
```