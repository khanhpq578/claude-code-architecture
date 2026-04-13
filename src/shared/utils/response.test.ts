import { successResponse, errorResponse } from './response'

describe('successResponse', () => {
  it('should return success true with data', () => {
    const result = successResponse({ id: '1', name: 'Test' })
    expect(result.success).toBe(true)
    expect(result.data).toEqual({ id: '1', name: 'Test' })
    expect(result.error).toBeUndefined()
  })

  it('should include meta when provided', () => {
    const result = successResponse([], { page: 1, total: 100 })
    expect(result.meta).toEqual({ page: 1, total: 100 })
  })
})

describe('errorResponse', () => {
  it('should return success false with error', () => {
    const result = errorResponse('NOT_FOUND', 'User not found')
    expect(result.success).toBe(false)
    expect(result.error).toEqual({ code: 'NOT_FOUND', message: 'User not found' })
    expect(result.data).toBeUndefined()
  })
})
