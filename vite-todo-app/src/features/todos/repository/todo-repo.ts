import { apiRequest } from '@/lib/utils'
import type { TodoData, TodoFilters } from '../entity/todo'
import { TodoEntity, CreateTodoEntity } from '../entity/todo'

export const todoEntityToJSON = (todo: TodoEntity): TodoData => {
  return {
    id: todo.id.value,
    user_id: todo.user_id.value,
    title: todo.title.value,
    body: todo.body.value,
    due_date: todo.due_date.value,
    completed_at: todo.completed_at.value,
    created_at: todo.created_at,
    updated_at: todo.updated_at
  }
}

export const createTodo = async (todo: CreateTodoEntity): Promise<TodoEntity> => {
  const requestBody = {
    title: todo.title.value,
    body: todo.body.value,
    due_date: todo.due_date.value
  }

  const response = await apiRequest('/todos', {
    method: 'POST',
    body: JSON.stringify(requestBody)
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to create todo')
  }

  const data: TodoData = await response.json()
  return TodoEntity.fromJSON(data)
}

export const getTodos = async (filters?: TodoFilters): Promise<TodoEntity[]> => {
  let url = '/todos'
  
  if (filters) {
    const params = new URLSearchParams()
    
    if (filters.title) params.append('title', filters.title)
    if (filters.body) params.append('body', filters.body)
    if (filters.due_date_from) params.append('due_date_from', filters.due_date_from)
    if (filters.due_date_to) params.append('due_date_to', filters.due_date_to)
    if (filters.completed !== undefined) params.append('completed', filters.completed.toString())
    
    if (params.toString()) {
      url += `?${params.toString()}`
    }
  }

  const response = await apiRequest(url)

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || `Failed to fetch todos (${response.status})`)
  }

  const data: TodoData[] = await response.json()
  return data.map(todo => TodoEntity.fromJSON(todo))
}

export const updateTodo = async (id: string, todo: TodoEntity): Promise<TodoEntity> => {
  const requestBody = {
    title: todo.title.value,
    body: todo.body.value,
    due_date: todo.due_date.value
  }

  const response = await apiRequest(`/todos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(requestBody)
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to update todo')
  }

  const data: TodoData = await response.json()
  return TodoEntity.fromJSON(data)
}

export const toggleTodoStatus = async (id: string): Promise<TodoEntity> => {
  const response = await apiRequest(`/todos/${id}/toggle-status`, {
    method: 'PATCH'
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to toggle todo status')
  }

  const data: TodoData = await response.json()
  return TodoEntity.fromJSON(data)
}

export const deleteTodo = async (id: string): Promise<void> => {
  const response = await apiRequest(`/todos/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to delete todo')
  }
}

export const duplicateTodo = async (id: string): Promise<TodoEntity> => {
  const response = await apiRequest(`/todos/${id}/duplicate`, {
    method: 'POST'
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to duplicate todo')
  }

  const data: TodoData = await response.json()
  return TodoEntity.fromJSON(data)
}
