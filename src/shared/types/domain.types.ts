// Canonical types — keep in sync with docs/ECOSYSTEM.md

export enum UserRole {
  ADMIN = 'admin',
  USER  = 'user',
  GUEST = 'guest',
}

export enum Status {
  ACTIVE   = 'active',
  INACTIVE = 'inactive',
  PENDING  = 'pending',
}

export type User = {
  id: string
  email: string
  name: string
  role: UserRole
  status: Status
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
}

export type CreateUserDto = Pick<User, 'email' | 'name' | 'role'>
export type UpdateUserDto = Partial<Pick<User, 'name' | 'role' | 'status'>>

export type UserFilters = {
  role?: UserRole
  status?: Status
}
