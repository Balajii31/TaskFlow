import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-4xl font-bold">TaskFlow</h1>
        <p className="text-xl text-muted-foreground">Your personal task manager</p>
        <p className="text-muted-foreground">
          Manage your tasks efficiently with categories, priorities, and real-time updates.
        </p>
        <div className="flex flex-col gap-4 pt-4">
          <Link href="/register">
            <Button className="w-full">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="w-full bg-transparent">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
