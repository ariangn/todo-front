export class String200 {
  private readonly _value: string | undefined
  static readonly MAX_LENGTH = 200

  constructor(value: string | undefined) {
    if (value !== undefined) {
      if (value.length > String200.MAX_LENGTH) {
        throw new Error(`String must be less than or equal to ${String200.MAX_LENGTH} characters`)
      }
      this._value = value.trim() || undefined
    } else {
      this._value = undefined
    }
  }

  get value(): string | undefined {
    return this._value
  }

}
