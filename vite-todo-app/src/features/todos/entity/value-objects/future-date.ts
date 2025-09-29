export class FutureDate {
  private readonly _value: string | undefined

  constructor(value: string | undefined) {
    if (value !== undefined) {
      const date = new Date(value)
      const now = new Date()
      if (date <= now) {
        throw new Error('Date cannot be in the past')
      }
      this._value = value
    } else {
      this._value = undefined
    }
  }

  // For existing todos that might have past dates
  static fromExisting(value: string | undefined): FutureDate {
    const instance = Object.create(FutureDate.prototype)
    instance._value = value
    return instance
  }

  get value(): string | undefined {
    return this._value
  }

}
