export interface CreateTodoRequest {
  title: string
  body?: string
  due_date?: string
}

export interface TodoData {
  id: string
  user_id: string
  title: string
  body?: string
  due_date?: string
  completed_at?: string
  created_at: string
  updated_at: string
}

export class TodoEntity {
  public readonly id: string
  public readonly user_id: string
  public readonly title: string
  public readonly body?: string
  public readonly due_date?: string
  public readonly completed_at?: string
  public readonly created_at: string
  public readonly updated_at: string

  constructor(data: TodoData) {
    this.id = data.id
    this.user_id = data.user_id
    this.title = data.title
    this.body = data.body
    this.due_date = data.due_date
    this.completed_at = data.completed_at
    this.created_at = data.created_at
    this.updated_at = data.updated_at
  }

  get isCompleted(): boolean {
    return !!this.completed_at
  }

  get isOverdue(): boolean {
    if (!this.due_date || this.isCompleted) return false
    return new Date(this.due_date) < new Date()
  }

  toJSON(): TodoData {
    return {
      id: this.id,
      user_id: this.user_id,
      title: this.title,
      body: this.body,
      due_date: this.due_date,
      completed_at: this.completed_at,
      created_at: this.created_at,
      updated_at: this.updated_at
    }
  }

  static fromJSON(data: TodoData): TodoEntity {
    return new TodoEntity(data)
  }
}

export interface TodoFilters {
  title?: string
  body?: string
  due_date_from?: string
  due_date_to?: string
  completed?: boolean
}
