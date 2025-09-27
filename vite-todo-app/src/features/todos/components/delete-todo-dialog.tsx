import { useState } from "react"
import { toast } from "sonner"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { deleteTodo } from "@/features/todos/repository/todo-repo"
import type { TodoEntity } from "@/features/todos/entity/todo"

interface DeleteTodoDialogProps {
  todo: TodoEntity
  refreshTodos: () => void
  children: React.ReactNode
}

export function DeleteTodoDialog({ todo, refreshTodos, children }: DeleteTodoDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDelete = async () => {
    setIsLoading(true)
    setError(null)

    try {
      await deleteTodo(todo.id.value)
      refreshTodos()
      toast("Task deleted successfully", {
        description: `"${todo.title.value}" has been permanently removed`,
      })
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError('Failed to delete task. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This will delete the task permanently. If you completed the task, please mark it as completed instead.
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        {error && (
          <div className="text-red-600 text-sm text-center mb-4">{error}</div>
        )}
        
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
  