import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChevronDownIcon } from "lucide-react"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
  import { Calendar } from "@/components/ui/calendar"
import { updateTodo } from "@/features/todos/repository/todo-repo"
import type { Todo, CreateTodoRequest } from "@/features/todos/entity/todo"
import { z } from "zod"

// zod schema for form validation
const editTodoSchema = z.object({
  title: z.string().min(1, "Title is required").max(50, "Title must be 50 characters or less"),
  details: z.string().max(200, "Details must be 200 characters or less").optional(),
  due_date: z.string().min(1, "Due date is required").refine((dateTime) => {
    const selectedDateTime = new Date(dateTime)
    const now = new Date()
    return selectedDateTime > now
  }, "Due date and time must be in the future")
})

type EditTodoFormData = z.infer<typeof editTodoSchema>

interface EditTodoDialogProps {
  todo: Todo
  refreshTodos: () => void
  children: React.ReactNode
}

export function EditTodoDialog({ todo, refreshTodos, children }: EditTodoDialogProps) {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [time, setTime] = useState('10:30:00')
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  // pre-populate form with existing todo data
  useEffect(() => {
    if (todo) {
      setTitle(todo.title)
      setDetails(todo.body || '')
      
      if (todo.due_date) {
        const dueDate = new Date(todo.due_date)
        setDate(dueDate)
        // format time 
        const hours = dueDate.getHours().toString().padStart(2, '0')
        const minutes = dueDate.getMinutes().toString().padStart(2, '0')
        const seconds = dueDate.getSeconds().toString().padStart(2, '0')
        setTime(`${hours}:${minutes}:${seconds}`)
      }
    }
  }, [todo])

  const validateForm = (): boolean => {
    try {
      if (!date) {
        setValidationErrors({ due_date: "Due date is required" })
        return false
      }

      // Create a Date object with the selected date and time
      const [year, month, day] = date.toISOString().split('T')[0].split('-')
      const [hours, minutes, seconds] = time.split(':')
      const selectedDateTime = new Date(parseInt(year), parseInt(month) - 1, parseInt(day), parseInt(hours), parseInt(minutes), parseInt(seconds))
      
      const formData: EditTodoFormData = {
        title: title.trim(),
        details: details.trim() || undefined,
        due_date: selectedDateTime.toISOString()
      }
      
      editTodoSchema.parse(formData)
      setValidationErrors({})
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {}
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            errors[issue.path[0] as string] = issue.message
          }
        })
        setValidationErrors(errors)
      }
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Create a Date object with the selected date and time, then convert to ISO string
      const [year, month, day] = date!.toISOString().split('T')[0].split('-')
      const [hours, minutes, seconds] = time.split(':')
      const selectedDateTime = new Date(parseInt(year), parseInt(month) - 1, parseInt(day), parseInt(hours), parseInt(minutes), parseInt(seconds))
      
      const todoData: CreateTodoRequest = {
        title: title.trim(),
        due_date: selectedDateTime.toISOString()
      }
      
      // only include body if details are provided
      if (details.trim()) {
        todoData.body = details.trim()
      }
      
      await updateTodo(todo.id, todoData)

      // success - close dialog and refresh todos
      setDialogOpen(false)
      refreshTodos()
      
      console.log('Task updated successfully')
      
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError('Failed to update task. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setTitle(todo.title)
      setDetails(todo.body || '')
      if (todo.due_date) {
        const dueDate = new Date(todo.due_date)
        setDate(dueDate)
        // Format time as HH:MM:SS for the time input
        const hours = dueDate.getHours().toString().padStart(2, '0')
        const minutes = dueDate.getMinutes().toString().padStart(2, '0')
        const seconds = dueDate.getSeconds().toString().padStart(2, '0')
        setTime(`${hours}:${minutes}:${seconds}`)
      }
      setValidationErrors({})
      setError('')
    }
    setDialogOpen(open)
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit task</DialogTitle>
            <DialogDescription>
              Update task details and click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 mt-4">
            <div className="grid gap-3">
              <Label htmlFor="title">Title *</Label>
              <Input 
                id="title" 
                name="title" 
                placeholder="Buy groceries" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={isLoading}
              />
              {validationErrors.title && (
                <p className="text-sm text-red-600">{validationErrors.title}</p>
              )}
            </div>
            <div className="grid gap-3">
              <Label htmlFor="details">Details</Label>
              <Textarea
                  id="details"
                  name="details"
                  placeholder="Optional; e.g. Need to buy ingredients for dinner"
                  className="resize-none"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  disabled={isLoading}
                />
              {validationErrors.details && (
                <p className="text-sm text-red-600">{validationErrors.details}</p>
              )}
            </div>
            <div className="grid gap-3">
              <div className="flex gap-4">
                <div className="flex flex-col gap-3">
                  <Label htmlFor="date-picker">
                    Due Date *
                  </Label>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        id="date-picker"
                        className="w-32 justify-between font-normal"
                        type="button"
                        disabled={isLoading}
                      >
                        {date ? date.toLocaleDateString() : "Select date"}
                        <ChevronDownIcon />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        captionLayout="dropdown"
                        onSelect={(date) => {
                          setDate(date)
                          setOpen(false)
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="time-picker">
                    Time
                  </Label>
                  <Input
                    type="time"
                    id="time-picker"
                    step="1"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                    disabled={isLoading}
                  />
                </div>
              </div>
              {validationErrors.due_date && (
                <p className="text-sm text-red-600">{validationErrors.due_date}</p>
              )}
            </div>
            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}
          </div>
          <DialogFooter className="mt-4">
            <Button 
              type="button" 
              variant="outline" 
              disabled={isLoading}
              onClick={() => handleDialogClose(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
