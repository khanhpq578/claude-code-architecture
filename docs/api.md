# API Contracts

## Base URL
```
Development: http://localhost:3000/api
Production:  https://your-domain.com/api
```

## Authentication
All protected routes require:
```
Authorization: Bearer <jwt_token>
```

## Response Format
```typescript
type ApiResponse<T> = {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
  }
  meta?: {
    page?: number
    total?: number
  }
}
```

## Endpoints

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/login` | Login |
| POST | `/auth/register` | Register |
| POST | `/auth/logout` | Logout |
| GET  | `/auth/me` | Current user |

### Users
| Method | Path | Description |
|--------|------|-------------|
| GET | `/users` | List users |
| GET | `/users/:id` | Get user |
| PATCH | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

---
_Add your endpoints above as you build them._
