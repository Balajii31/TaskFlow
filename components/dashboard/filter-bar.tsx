"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const categories = ["General", "Work", "Personal", "Shopping", "Health"]
const priorities = ["Low", "Medium", "High", "Urgent"]

interface FilterBarProps {
  selectedCategory: string | null
  selectedPriority: string | null
  onCategoryChange: (category: string | null) => void
  onPriorityChange: (priority: string | null) => void
}

export function FilterBar({ selectedCategory, selectedPriority, onCategoryChange, onPriorityChange }: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <Select
        value={selectedCategory || "all"}
        onValueChange={(value) => onCategoryChange(value === "all" ? null : value)}
      >
        <SelectTrigger className="w-full sm:w-48">
          <SelectValue placeholder="Filter by category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={selectedPriority || "all"}
        onValueChange={(value) => onPriorityChange(value === "all" ? null : value)}
      >
        <SelectTrigger className="w-full sm:w-48">
          <SelectValue placeholder="Filter by priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priorities</SelectItem>
          {priorities.map((priority) => (
            <SelectItem key={priority} value={priority}>
              {priority}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        onClick={() => {
          onCategoryChange(null)
          onPriorityChange(null)
        }}
        className="w-full sm:w-auto"
      >
        Clear Filters
      </Button>
    </div>
  )
}
