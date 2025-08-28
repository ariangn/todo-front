export interface CreateTodoRequest {
  title: string
  body?: string
  due_date?: string
}

export interface Todo {
  id: string
  user_id: string
  title: string
  body?: string
  due_date?: string
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface TodoFilters {
  title?: string
  body?: string
  due_date_from?: string
  due_date_to?: string
  completed?: boolean
}
