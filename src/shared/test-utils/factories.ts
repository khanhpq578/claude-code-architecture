import { User, UserRole, Status } from '../types/domain.types'

let idCounter = 1

export const getMockUser = (overrides?: Partial<User>): User => ({
  id: `test-user-${idCounter++}`,
  email: 'test@example.com',
  name: 'Test User',
  role: UserRole.USER,
  status: Status.ACTIVE,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  deletedAt: null,
  ...overrides,
})
