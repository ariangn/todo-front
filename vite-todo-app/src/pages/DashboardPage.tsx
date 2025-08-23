import { CreateTodoDialog } from "@/components/create-todo-dialog"
import { DashboardTop } from "@/components/dashboard-top"
import { ScrollableTodos } from "@/components/scrollable-todos"
import { useState, useEffect } from "react"
import { getTodos } from "@/utils/todoService"
import type { Todo } from "@/utils/todoService"

export default function DashboardPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchTodos = async () => {
    try {
      const fetchedTodos = await getTodos()
      setTodos(fetchedTodos)
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <div className="min-h-screen relative">
      <DashboardTop />
      
      {/* main dashboard content */}
      <div className="flex flex-col min-h-screen w-full p-6 md:p-10">
        {/* create task button - edit position later */}
        <div className="flex justify-center mb-8">
          <CreateTodoDialog refreshTodos={fetchTodos} />
        </div>

        {/* Todo List */}
        <div className="flex-1">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading tasks...</p>
            </div>
          ) : (
            <ScrollableTodos todos={todos} refreshTodos={fetchTodos} />
          )}
        </div>
      </div>
    </div>
  )
}