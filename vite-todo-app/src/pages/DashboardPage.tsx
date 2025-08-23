import { CreateTodoDialog } from "@/components/create-todo-dialog"
import { DashboardTop } from "@/components/dashboard-top"

export default function DashboardPage() {
  return (
    <div className="min-h-screen relative">
      <DashboardTop />
      
      {/* main dashboard content */}
      <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
        <CreateTodoDialog />
      </div>
    </div>
  )
}