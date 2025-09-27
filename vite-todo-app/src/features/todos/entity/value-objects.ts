export class Title {
  private readonly _value: string
  static readonly MAX_LENGTH = 50

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('title is required')
    }
    if (value.length > Title.MAX_LENGTH) {
      throw new Error(`title must be less than or equal to ${Title.MAX_LENGTH} characters`)
    }
    this._value = value.trim()
  }

  get value(): string {
    return this._value
  }

  equals(other: Title): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}

export class Body {
  private readonly _value: string | undefined
  static readonly MAX_LENGTH = 200

  constructor(value: string | undefined) {
    if (value !== undefined) {
      if (value.length > Body.MAX_LENGTH) {
        throw new Error(`body must be less than or equal to ${Body.MAX_LENGTH} characters`)
      }
      this._value = value.trim() || undefined
    } else {
      this._value = undefined
    }
  }

  get value(): string | undefined {
    return this._value
  }

  equals(other: Body): boolean {
    return this._value === other._value
  }

  toString(): string | undefined {
    return this._value
  }
}

export class DueDate {
  private readonly _value: string | undefined

  constructor(value: string | undefined) {
    if (value !== undefined) {
      const dueDate = new Date(value)
      const now = new Date()
      if (dueDate <= now) {
        throw new Error('due date cannot be in the past')
      }
      this._value = value
    } else {
      this._value = undefined
    }
  }

  // for existing todos that might have past due dates
  static fromExisting(value: string | undefined): DueDate {
    const instance = Object.create(DueDate.prototype)
    instance._value = value
    return instance
  }

  get value(): string | undefined {
    return this._value
  }

  equals(other: DueDate): boolean {
    return this._value === other._value
  }

  toString(): string | undefined {
    return this._value
  }
}

export class CompletedAt {
  private readonly _value: string | undefined

  constructor(value: string | undefined) {
    if (value !== undefined) {
      const completedAt = new Date(value)
      const now = new Date()
      if (completedAt > now) {
        throw new Error('completed at cannot be in the future')
      }
      this._value = value
    } else {
      this._value = undefined
    }
  }

  get value(): string | undefined {
    return this._value
  }

  equals(other: CompletedAt): boolean {
    return this._value === other._value
  }

  toString(): string | undefined {
    return this._value
  }
}

export class TodoID {
  private readonly _value: string

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('todo ID cannot be empty')
    }
    this._value = value.trim()
  }

  get value(): string {
    return this._value
  }

  equals(other: TodoID): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}

export class UserID {
  private readonly _value: string

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('user ID cannot be empty')
    }
    this._value = value.trim()
  }

  get value(): string {
    return this._value
  }

  equals(other: UserID): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}
