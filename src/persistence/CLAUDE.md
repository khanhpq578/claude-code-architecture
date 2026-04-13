# Persistence Layer

## Purpose
Database access via repository pattern. No business logic here.

## Conventions
- One repository per entity: `<entity>.repository.ts`
- Repositories are classes implementing an interface
- Never raw SQL in service layer — always call repository methods
- All queries handle soft deletes (filter `deleted_at IS NULL`)

## Repository Template
```typescript
export interface IUserRepository {
  findById(id: string): Promise<User | null>
  findAll(filters?: UserFilters): Promise<User[]>
  create(data: CreateUserDto): Promise<User>
  update(id: string, data: UpdateUserDto): Promise<User>
  softDelete(id: string): Promise<void>
}
```

## Field Names
See `docs/ECOSYSTEM.md` for canonical field names and types.
