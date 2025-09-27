import { TodoCard } from "./todo-card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CreateTodoDialog } from "./create-todo-dialog"
import { useAutoAnimate } from '@formkit/auto-animate/react'
import type { TodoEntity } from "@/features/todos/entity/todo"

interface ScrollableTodosProps {
  todos: TodoEntity[]
  refreshTodos: () => void
  onToggleStatus: (todoId: string, newStatus: boolean) => void
  togglingTodos: Set<string>
}

export function ScrollableTodos({ todos, refreshTodos, onToggleStatus, togglingTodos }: ScrollableTodosProps) {
  const [parent] = useAutoAnimate({
    duration: 800,
    easing: 'ease-in-out'
  })

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* header with task count and create button */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-600 mt-1">
            {todos.length === 0 ? 'No tasks yet' : `${todos.length} task${todos.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <CreateTodoDialog refreshTodos={refreshTodos} />
      </div>

      <ScrollArea className="h-[70vh]">
        {todos.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">No tasks created yet</p>
            <p className="text-sm mt-1">Create your first task to get started!</p>
          </div>
        ) : (
          <div ref={parent} className="space-y-3 pr-4">
            {todos.map((todo) => (
              <div key={todo.id.value}>
                <TodoCard 
                  todo={todo}
                  refreshTodos={refreshTodos}
                  onToggleStatus={onToggleStatus}
                  isToggling={togglingTodos.has(todo.id.value)}
                />
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
