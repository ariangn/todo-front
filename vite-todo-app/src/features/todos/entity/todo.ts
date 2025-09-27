import { Title, Body, DueDate, CompletedAt, TodoID, UserID } from './value-objects'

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

export interface CreateTodoRequest {
  title: string
  body?: string
  due_date?: string
}

// for creation - doesn't require id fields gen by backend
export class CreateTodoEntity {
  public readonly title: Title
  public readonly body: Body
  public readonly due_date: DueDate

  constructor(data: CreateTodoRequest) {
    this.title = new Title(data.title)
    this.body = new Body(data.body)
    this.due_date = new DueDate(data.due_date)
  }
}

export class TodoEntity {
  public readonly id: TodoID
  public readonly user_id: UserID
  public readonly title: Title
  public readonly body: Body
  public readonly due_date: DueDate
  public readonly completed_at: CompletedAt
  public readonly created_at: string
  public readonly updated_at: string

  constructor(data: TodoData) {
    this.id = new TodoID(data.id)
    this.user_id = new UserID(data.user_id)
    this.title = new Title(data.title)
    this.body = new Body(data.body)
    this.due_date = DueDate.fromExisting(data.due_date)
    this.completed_at = new CompletedAt(data.completed_at)
    this.created_at = data.created_at
    this.updated_at = data.updated_at
  }

  get isCompleted(): boolean {
    return !!this.completed_at.value
  }

  get isOverdue(): boolean {
    if (!this.due_date.value || this.isCompleted) return false
    return new Date(this.due_date.value) < new Date()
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
