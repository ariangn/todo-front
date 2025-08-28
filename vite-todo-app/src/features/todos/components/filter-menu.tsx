import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Calendar04 from "@/features/todos/components/calendar-04"
import { useState } from "react"
import type { DateRange } from "react-day-picker"
import { ListFilter } from 'lucide-react';

interface AddFilterMenuProps {
  onStatusFilterChange: (status: 'all' | 'completed' | 'in_progress') => void;
  onDateRangeFilterChange: (dateRange: DateRange | undefined) => void;
  currentStatusFilter: 'all' | 'completed' | 'in_progress';
  currentDateRange: DateRange | undefined;
}

export function AddFilterMenu({ 
  onStatusFilterChange, 
  onDateRangeFilterChange,
  currentStatusFilter,
  currentDateRange
}: AddFilterMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleStatusSelect = (status: 'all' | 'completed' | 'in_progress') => {
    onStatusFilterChange(status)
    setIsOpen(false)
  }

  const handleDateRangeSelect = (dateRange: DateRange | undefined) => {
    onDateRangeFilterChange(dateRange)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline"><ListFilter className="w-4 h-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>Filter by</DropdownMenuLabel>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Task Status</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem 
                  onClick={() => handleStatusSelect('all')}
                  className={currentStatusFilter === 'all' ? 'bg-accent' : ''}
                >
                  All
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => handleStatusSelect('in_progress')}
                  className={currentStatusFilter === 'in_progress' ? 'bg-accent' : ''}
                >
                  In Progress
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => handleStatusSelect('completed')}
                  className={currentStatusFilter === 'completed' ? 'bg-accent' : ''}
                >
                  Completed
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Due Date</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <Calendar04 
                  selectedDateRange={currentDateRange}
                  onDateRangeSelect={handleDateRangeSelect}
                />
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
