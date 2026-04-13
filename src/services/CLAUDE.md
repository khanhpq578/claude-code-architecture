# Services Layer

## Purpose
Business logic and orchestration. The core of the application.

## Conventions
- One service per feature/domain: `<feature>.service.ts`
- Services are classes injected with repositories
- No HTTP context here (no req/res)
- Throw `AppError` for expected failures
- All public methods should be async

## Service Template
```typescript
export class UserService {
  constructor(private readonly userRepo: IUserRepository) {}

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepo.findById(id)
    if (!user) throw new AppError('NOT_FOUND', 'User not found', 404)
    return user
  }
}
```
