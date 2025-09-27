import { DashboardTop } from "@/features/todos/components/dashboard-top"
import { ScrollableTodos } from "@/features/todos/components/scrollable-todos"
import { SearchFilterSort } from "@/features/todos/components/search-filter-sort"
import { useState, useEffect, useMemo, useCallback } from "react"
import { getTodos, toggleTodoStatus, todoEntityToJSON } from "@/features/todos/repository/todo-repo"
import type { TodoEntity, TodoFilters } from "@/features/todos/entity/todo"
import { TodoEntity as TodoEntityClass } from "@/features/todos/entity/todo"
import type { SortOption } from "@/features/todos/components/sort-by"
import type { DateRange } from "react-day-picker"

export default function DashboardPage() {

  const [todos, setTodos] = useState<TodoEntity[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [togglingTodos, setTogglingTodos] = useState<Set<string>>(new Set())
  
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'in_progress'>('all')
  const [dateRangeFilter, setDateRangeFilter] = useState<DateRange | undefined>(undefined)
  const [currentSort, setCurrentSort] = useState<SortOption>('default')

  const buildFilters = useCallback((): TodoFilters => {
    const filters: TodoFilters = {}
    
    // search filter - search both title and body
    if (searchTerm) {
      filters.title = searchTerm
      filters.body = searchTerm
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filters.completed = statusFilter === 'completed'
    }
    
    // Date range filter
    if (dateRangeFilter?.from) {
      const fromDate = new Date(dateRangeFilter.from)
      fromDate.setHours(0, 0, 0, 0) // start of day
      filters.due_date_from = fromDate.toISOString()
    }
    
    if (dateRangeFilter?.to) {
      const toDate = new Date(dateRangeFilter.to)
      toDate.setHours(23, 59, 59, 999) // end of day
      filters.due_date_to = toDate.toISOString()
    }
    
    return filters
  }, [searchTerm, statusFilter, dateRangeFilter])

  const fetchTodos = async (filters?: TodoFilters) => {
    setIsLoading(true)
    try {
      const fetchedTodos = await getTodos(filters)
      setTodos(fetchedTodos)
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch todos whenever filters change
  useEffect(() => {
    const filters = buildFilters()
    fetchTodos(filters)
  }, [searchTerm, statusFilter, dateRangeFilter, buildFilters])

  // client-side sorting 
  const sortedTodos = useMemo(() => {
    const sorted = [...todos]
    
    switch (currentSort) {
      case 'default':
        // default sort: incomplete by due date, then completed by due date
        // default because incomplete tasks are ensured to be first
        return sorted.sort((a, b) => {
          // first priority: completion status (incomplete first)
          if (a.isCompleted !== b.isCompleted) {
            return a.isCompleted ? 1 : -1
          }
          
          // second priority: due date (earliest first)
          if (a.due_date.value && b.due_date.value) {
            return new Date(a.due_date.value).getTime() - new Date(b.due_date.value).getTime()
          }
          
          // handle tasks without due dates
          if (!a.due_date.value && !b.due_date.value) return 0
          if (!a.due_date.value) return 1
          if (!b.due_date.value) return -1
          
          return 0
        })
      
      case 'due_date':
        return sorted.sort((a, b) => {
          if (!a.due_date.value && !b.due_date.value) return 0
          if (!a.due_date.value) return 1
          if (!b.due_date.value) return -1
          return new Date(a.due_date.value).getTime() - new Date(b.due_date.value).getTime()
        })
      
      case 'last_updated':
        return sorted.sort((a, b) => 
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        )
      
      case 'date_created':
        return sorted.sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
      
      default:
        return sorted
    }
  }, [todos, currentSort])

  // optimistic update function
  const updateTodoOptimistically = (todoId: string, updates: { completed_at?: string | undefined; updated_at?: string }) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => {
        if (todo.id.value === todoId) {
          const updatedData = todoEntityToJSON(todo)
          
          // Apply updates
          if (updates.completed_at !== undefined) {
            updatedData.completed_at = updates.completed_at
          }
          if (updates.updated_at) {
            updatedData.updated_at = updates.updated_at
          }
          return TodoEntityClass.fromJSON(updatedData)
        }
        return todo
      })
    )
  }

  // enhanced toggle function with optimistic updates
  const handleToggleStatus = async (todoId: string, newStatus: boolean) => {
    // Prevent multiple simultaneous toggles for the same todo
    if (togglingTodos.has(todoId)) {
      console.log('Toggle already in progress for todo:', todoId)
      return
    }

    const todo = todos.find(t => t.id.value === todoId)
    if (!todo) return

    setTogglingTodos(prev => new Set(prev).add(todoId))
    const optimisticUpdate = {
      completed_at: newStatus ? new Date().toISOString() : undefined
    }
    updateTodoOptimistically(todoId, optimisticUpdate)

    try {
      // Make API call and get the updated todo
      const updatedTodo = await toggleTodoStatus(todoId)
      
      // Update the todo list with the actual response from the server
      setTodos(prevTodos => 
        prevTodos.map(t => 
          t.id.value === todoId ? updatedTodo : t
        )
      )
    } catch (error) {
      console.error('Failed to toggle task status:', error)
      // revert optimistic update on error
      updateTodoOptimistically(todoId, {
        completed_at: newStatus ? undefined : todo.completed_at.value
      })
      // show error message to user
      alert('Failed to update task status. Please try again.')
    } finally {
      // Remove from toggling set
      setTogglingTodos(prev => {
        const newSet = new Set(prev)
        newSet.delete(todoId)
        return newSet
      })
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <div className="min-h-screen relative">
      <DashboardTop />
      
      <div className="flex flex-col min-h-screen w-full p-6 md:p-10">
        {/* search, filter, and sort controls */}
        <div className="mt-12 mb-6">
          <SearchFilterSort
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            dateRangeFilter={dateRangeFilter}
            onDateRangeFilterChange={setDateRangeFilter}
            currentSort={currentSort}
            onSortChange={setCurrentSort}
          />
        </div>

        {/* Todo List */}
        <div className="flex-1">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading tasks...</p>
            </div>
          ) : (
            <ScrollableTodos 
              todos={sortedTodos} 
              refreshTodos={() => fetchTodos(buildFilters())}
              onToggleStatus={handleToggleStatus}
              togglingTodos={togglingTodos}
            />
          )}
        </div>
      </div>
    </div>
  )
}
