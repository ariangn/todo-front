export class String50 {
  private readonly _value: string
  static readonly MAX_LENGTH = 50

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('String is required')
    }
    if (value.length > String50.MAX_LENGTH) {
      throw new Error(`String must be less than or equal to ${String50.MAX_LENGTH} characters`)
    }
    this._value = value.trim()
  }

  get value(): string {
    return this._value
  }
}
