# API Layer

## Purpose
Route definitions, request validation, and response formatting.

## Conventions
- Each feature has its own folder: `src/api/<feature>/`
- Routes defined in `routes.ts`
- Zod schemas in `schema.ts`
- No business logic here — delegate to services

## Response Format
Always use `ApiResponse<T>` from `src/shared/types/api.types.ts`:
```typescript
return res.json({
  success: true,
  data: result,
})
```

## Error Handling
Use the global error handler — throw typed errors from services:
```typescript
throw new AppError('NOT_FOUND', 'User not found', 404)
```
