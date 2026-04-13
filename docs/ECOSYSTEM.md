# Ecosystem — Shared Data Schema

> Single source of truth for field names, types, and enums.
> All layers (API, frontend, mobile) must use these exact names.

## Core Entities

### User
```typescript
type User = {
  id: string           // UUID
  email: string
  name: string
  role: UserRole
  createdAt: string    // ISO 8601
  updatedAt: string
}
```

## Enums

### UserRole
```typescript
enum UserRole {
  ADMIN = 'admin',
  USER  = 'user',
  GUEST = 'guest'
}
```

### Status
```typescript
enum Status {
  ACTIVE   = 'active',
  INACTIVE = 'inactive',
  PENDING  = 'pending'
}
```

## Naming Conventions
- IDs: `uuid` strings, field name suffix `Id` (e.g. `userId`)
- Dates: ISO 8601, suffix `At` (e.g. `createdAt`)
- Booleans: prefix `is` / `has` (e.g. `isActive`, `hasAccess`)
- Arrays: plural nouns (e.g. `users`, `items`)
