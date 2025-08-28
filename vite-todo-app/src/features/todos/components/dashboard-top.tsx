import { Button } from "@/components/ui/button"
import { logout, getUserEmail } from "@/features/auth/repository/auth-repo"
import { useState, useEffect } from "react"

export function DashboardTop() {
  const [userEmail, setUserEmail] = useState<string>('')

  useEffect(() => {
    const email = getUserEmail()
    if (email) {
      setUserEmail(email)
    }
  }, [])

  return (
    <>
      {/* top bar */}
      <div className="absolute top-4 left-4">
        <h1 className="text-2xl font-bold">TODO APP</h1>
      </div>
      
      {/* user info and logout button */}
      <div className="absolute top-4 right-4 flex items-center gap-4">
        {userEmail && (
          <span className="text-sm text-gray-600">
            {userEmail}
          </span>
        )}
        <Button onClick={logout} variant="outline">
          Logout
        </Button>
      </div>
    </>
  )
}
