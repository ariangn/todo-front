import { apiRequest } from '@/lib/utils'
import type { CreateTodoRequest, Todo, TodoFilters } from '../entity/todo'

export const createTodo = async (todoData: CreateTodoRequest): Promise<Todo> => {
  const response = await apiRequest('/todos', {
    method: 'POST',
    body: JSON.stringify(todoData)
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to create todo')
  }

  return response.json()
}

export const getTodos = async (filters?: TodoFilters): Promise<Todo[]> => {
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

  return response.json()
}

export const updateTodo = async (id: string, updates: Partial<CreateTodoRequest>): Promise<Todo> => {
  const response = await apiRequest(`/todos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates)
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to update todo')
  }

  return response.json()
}

export const toggleTodoStatus = async (id: string): Promise<Todo> => {
  const response = await apiRequest(`/todos/${id}/toggle-status`, {
    method: 'PATCH'
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to toggle todo status')
  }

  return response.json()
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

export const duplicateTodo = async (id: string): Promise<Todo> => {
  const response = await apiRequest(`/todos/${id}/duplicate`, {
    method: 'POST'
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || 'Failed to duplicate todo')
  }

  return response.json()
}
