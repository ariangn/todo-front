import { String50, String200, FutureDate, PastDate, StringID } from './value-objects'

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

export class TodoEntity {
  private readonly _id: StringID
  private readonly _user_id: StringID
  private readonly _title: String50
  private readonly _body: String200
  private readonly _due_date: FutureDate
  private readonly _completed_at: PastDate
  public readonly created_at: string
  public readonly updated_at: string

  constructor(data: TodoData) {
    this._id = new StringID(data.id)
    this._user_id = new StringID(data.user_id)
    this._title = new String50(data.title)
    this._body = new String200(data.body)
    this._due_date = FutureDate.fromExisting(data.due_date)
    this._completed_at = new PastDate(data.completed_at)
    this.created_at = data.created_at
    this.updated_at = data.updated_at
  }

  // Convenience getters that return the string values directly
  get id(): string {
    return this._id.value
  }

  get userId(): string {
    return this._user_id.value
  }

  get title(): string {
    return this._title.value
  }

  get body(): string | undefined {
    return this._body.value
  }

  get dueDate(): string | undefined {
    return this._due_date.value
  }

  get completedAt(): string | undefined {
    return this._completed_at.value
  }

  get isCompleted(): boolean {
    return !!this._completed_at.value
  }

  get isOverdue(): boolean {
    if (!this._due_date.value || this.isCompleted) return false
    return new Date(this._due_date.value) < new Date()
  }


  static fromJSON(data: TodoData): TodoEntity {
    return new TodoEntity(data)
  }

  // validate request data using vo
  static validateRequest(requestData: CreateTodoRequest): CreateTodoRequest {
    const title = new String50(requestData.title)
    const body = new String200(requestData.body)
    const dueDate = new FutureDate(requestData.due_date)
    
    // return validated data
    return {
      title: title.value,
      body: body.value,
      due_date: dueDate.value
    }
  }
}

export interface TodoFilters {
  title?: string
  body?: string
  due_date_from?: string
  due_date_to?: string
  completed?: boolean
}
