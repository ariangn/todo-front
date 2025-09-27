import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { XIcon, Pencil, CopyPlus } from "lucide-react"
import { DeleteTodoDialog } from "./delete-todo-dialog"
import { EditTodoDialog } from "./edit-todo-dialog"
import { duplicateTodo } from "@/features/todos/repository/todo-repo"
import type { TodoEntity } from "@/features/todos/entity/todo"

interface TodoCardProps {
  todo: TodoEntity
  refreshTodos: () => void
  onToggleStatus: (todoId: string, newStatus: boolean) => void
  isToggling?: boolean
}

export function TodoCard({ todo, refreshTodos, onToggleStatus, isToggling = false }: TodoCardProps) {
  const handleToggleStatus = async (checked: boolean) => {
    try {
      onToggleStatus(todo.id.value, checked)
      console.log(`Task ${checked ? 'completed' : 'marked as incomplete'}`)
    } catch (error) {
      console.error('Failed to toggle task status:', error)
    }
  }

  const handleDuplicate = async () => {
    try {
      await duplicateTodo(todo.id.value)
      refreshTodos()
      console.log('Task duplicated successfully')
    } catch (error) {
      console.error('Failed to duplicate task:', error)
    }
  }

  // check if task is past due and incomplete
  const isPastDue = todo.isOverdue
  const dueDateColor = isPastDue ? 'text-red-500' : 'text-gray-500'

  return (
    <Card className="hover:shadow-md transition-shadow relative">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <Checkbox 
              checked={todo.isCompleted}
              onCheckedChange={handleToggleStatus}
              disabled={isToggling}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <CardTitle className={`text-lg font-semibold ${todo.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                    {todo.title.value}
                  </CardTitle>
                  {/* edit button */}
                  <EditTodoDialog todo={todo} refreshTodos={refreshTodos}>
                    <div
                      className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-6 w-6 flex items-center justify-center"
                    >
                      <Pencil className="h-3 w-3" />
                    </div>
                  </EditTodoDialog>
                  {/* duplicate button */}
                  <div
                    onClick={handleDuplicate}
                    className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-6 w-6 flex items-center justify-center cursor-pointer"
                  >
                    <CopyPlus className="h-3 w-3" />
                  </div>
                </div>
                {todo.body.value && (
                  <CardDescription className={`mt-2 text-sm ${todo.isCompleted ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                    {todo.body.value}
                  </CardDescription>
                )}
                <div className="flex gap-4 mt-3 text-xs">
                  {todo.due_date.value && (
                    <span className={`flex items-center gap-1 ${dueDateColor}`}>
                      <span className="font-medium">Due:</span>
                      {new Date(todo.due_date.value).toLocaleDateString()} {new Date(todo.due_date.value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-gray-500">
                    <span className="font-medium">Created:</span>
                    {new Date(todo.created_at).toLocaleDateString()} {new Date(todo.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {/* delete button */}
      <DeleteTodoDialog todo={todo} refreshTodos={refreshTodos}>
        <div
          className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-2 right-2 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-8 w-8 flex items-center justify-center"
        >
          <XIcon className="h-4 w-4" />
        </div>
      </DeleteTodoDialog>
    </Card>
  )
}
