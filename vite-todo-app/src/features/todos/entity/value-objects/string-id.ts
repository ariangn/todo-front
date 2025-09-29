export class StringID {
  private readonly _value: string

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('ID cannot be empty')
    }
    this._value = value.trim()
  }

  get value(): string {
    return this._value
  }

}
