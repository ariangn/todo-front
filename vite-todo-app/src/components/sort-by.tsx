"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowDownUp } from 'lucide-react'
import { useState } from "react"

export type SortOption = 'default' | 'due_date' | 'last_updated' | 'date_created'

interface SortByComponentProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function SortByComponent({ currentSort, onSortChange }: SortByComponentProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSortSelect = (sort: SortOption) => {
    onSortChange(sort)
    setIsOpen(false)
  }

  const getSortLabel = (sort: SortOption): string => {
    switch (sort) {
      case 'default': return 'Default'
      case 'due_date': return 'Due Date'
      case 'last_updated': return 'Last Updated'
      case 'date_created': return 'Date Created'
      default: return 'Sort'
    }
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowDownUp className="w-4 h-4" />
          {getSortLabel(currentSort)}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={currentSort === 'default'}
          onCheckedChange={() => handleSortSelect('default')}
        >
          Default
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={currentSort === 'due_date'}
          onCheckedChange={() => handleSortSelect('due_date')}
        >
          Due Date
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={currentSort === 'last_updated'}
          onCheckedChange={() => handleSortSelect('last_updated')}
        >
          Last Updated
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={currentSort === 'date_created'}
          onCheckedChange={() => handleSortSelect('date_created')}
        >
          Date Created
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
