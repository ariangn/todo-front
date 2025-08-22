import { Button } from "@/components/ui/button"
import { logout } from "@/utils/auth"

export default function DashboardPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="flex flex-col items-center gap-4">
        <h1>Dashboard</h1>
        <Button onClick={logout}>Logout</Button>
      </div>
    </div>
  )
}