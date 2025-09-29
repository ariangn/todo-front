export class PastDate {
  private readonly _value: string | undefined

  constructor(value: string | undefined) {
    if (value !== undefined) {
      const date = new Date(value)
      const now = new Date()
      if (date > now) {
        throw new Error('Date cannot be in the future')
      }
      this._value = value
    } else {
      this._value = undefined
    }
  }

  get value(): string | undefined {
    return this._value
  }

}
