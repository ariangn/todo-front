import { DashboardTop } from "@/features/todos/components/dashboard-top"
import { ScrollableTodos } from "@/features/todos/components/scrollable-todos"
import { SearchFilterSort } from "@/features/todos/components/search-filter-sort"
import { useState, useEffect, useMemo } from "react"
import { getTodos, toggleTodoStatus } from "@/features/todos/repository/todo-repo"
import type { Todo } from "@/features/todos/entity/todo"
import type { SortOption } from "@/features/todos/components/sort-by"
import type { DateRange } from "react-day-picker"

export default function DashboardPage() {

  const [todos, setTodos] = useState<Todo[]>([])
  const [isLoading, setIsLoading] = useState(false)
  
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'in_progress'>('all')
  const [dateRangeFilter, setDateRangeFilter] = useState<DateRange | undefined>(undefined)
  const [currentSort, setCurrentSort] = useState<SortOption>('default')

  const fetchTodos = async () => {
    setIsLoading(true)
    try {
      const fetchedTodos = await getTodos()
      setTodos(fetchedTodos)
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      // search filter (title or body)
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        const titleMatch = todo.title.toLowerCase().includes(searchLower)
        const bodyMatch = todo.body?.toLowerCase().includes(searchLower) || false
        
        if (!titleMatch && !bodyMatch) return false
      }
      
      // status filter
      if (statusFilter !== 'all') {
        const isCompleted = !!todo.completed_at
        if (statusFilter === 'completed' && !isCompleted) return false
        if (statusFilter === 'in_progress' && isCompleted) return false
      }
      
      // date range filter
      if (dateRangeFilter?.from && todo.due_date) {
        const dueDate = new Date(todo.due_date)
        const fromDate = new Date(dateRangeFilter.from)
        fromDate.setHours(0, 0, 0, 0) // start of day
        
        if (dueDate < fromDate) return false
      }
      
      if (dateRangeFilter?.to && todo.due_date) {
        const dueDate = new Date(todo.due_date)
        const toDate = new Date(dateRangeFilter.to)
        toDate.setHours(23, 59, 59, 999) // end of day
        
        if (dueDate > toDate) return false
      }
      
      return true
    })
  }, [todos, searchTerm, statusFilter, dateRangeFilter])

  // client-side sorting
  const sortedTodos = useMemo(() => {
    const sorted = [...filteredTodos]
    
    switch (currentSort) {
      case 'default':
        // default sort: incomplete by due date, then completed by due date
        // default because incomplete tasks are ensured to be first
        return sorted.sort((a, b) => {
          // first priority: completion status (incomplete first)
          if (!!a.completed_at !== !!b.completed_at) {
            return a.completed_at ? 1 : -1
          }
          
          // second priority: due date (earliest first)
          if (a.due_date && b.due_date) {
            return new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
          }
          
          // handle tasks without due dates
          if (!a.due_date && !b.due_date) return 0
          if (!a.due_date) return 1
          if (!b.due_date) return -1
          
          return 0
        })
      
      case 'due_date':
        return sorted.sort((a, b) => {
          if (!a.due_date && !b.due_date) return 0
          if (!a.due_date) return 1
          if (!b.due_date) return -1
          return new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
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
  }, [filteredTodos, currentSort])

  // optimistic update function
  const updateTodoOptimistically = (todoId: string, updates: Partial<Todo>) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === todoId ? { ...todo, ...updates } : todo
      )
    )
  }

  // enhanced toggle function with optimistic updates
  const handleToggleStatus = async (todoId: string, newStatus: boolean) => {
    const todo = todos.find(t => t.id === todoId)
    if (!todo) return

    // optimistic update - immediately show the change
    const optimisticUpdate = {
      completed_at: newStatus ? new Date().toISOString() : undefined
    }
    updateTodoOptimistically(todoId, optimisticUpdate)

    try {
      // Make API call in background
      await toggleTodoStatus(todoId)
    } catch (error) {
      console.error('Failed to toggle task status:', error)
      // revert optimistic update on error
      updateTodoOptimistically(todoId, {
        completed_at: newStatus ? undefined : todo.completed_at
      })
      // show error message to user
      alert('Failed to update task status. Please try again.')
    }
  }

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
              refreshTodos={fetchTodos}
              onToggleStatus={handleToggleStatus}
            />
          )}
        </div>
      </div>
    </div>
  )
}