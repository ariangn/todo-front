
import { SearchBar } from "./search-bar"
import { AddFilterMenu } from "./filter-menu"
import { SortByComponent, type SortOption } from "./sort-by"
import { Badge } from "../../../components/ui/badge"
import { X } from "lucide-react"
import type { DateRange } from "react-day-picker"

interface SearchFilterSortProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: 'all' | 'completed' | 'in_progress';
  onStatusFilterChange: (status: 'all' | 'completed' | 'in_progress') => void;
  dateRangeFilter: DateRange | undefined;
  onDateRangeFilterChange: (dateRange: DateRange | undefined) => void;
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function SearchFilterSort({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  dateRangeFilter,
  onDateRangeFilterChange,
  currentSort,
  onSortChange
}: SearchFilterSortProps) {
  const clearStatusFilter = () => {
    onStatusFilterChange('all')
  }

  const clearDateRangeFilter = () => {
    onDateRangeFilterChange(undefined)
  }

  const formatDateRange = (dateRange: DateRange): string => {
    if (!dateRange.from) return ''
    
    const fromDate = dateRange.from.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
    
    if (!dateRange.to) return `From: ${fromDate}`
    
    const toDate = dateRange.to.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
    
    return `${fromDate} - ${toDate}`
  }

  const getStatusLabel = (status: 'all' | 'completed' | 'in_progress'): string => {
    switch (status) {
      case 'completed': return 'Completed'
      case 'in_progress': return 'In Progress'
      default: return 'All'
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={onSearchChange} 
          />
        </div>
        <div className="flex gap-2">
          <AddFilterMenu
            onStatusFilterChange={onStatusFilterChange}
            onDateRangeFilterChange={onDateRangeFilterChange}
            currentStatusFilter={statusFilter}
            currentDateRange={dateRangeFilter}
          />
          <SortByComponent
            currentSort={currentSort}
            onSortChange={onSortChange}
          />
        </div>
      </div>

      {/* badges for filters */}
      {(statusFilter !== 'all' || dateRangeFilter) && (
        <div className="flex flex-wrap gap-2">
          {statusFilter !== 'all' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Status: {getStatusLabel(statusFilter)}
              <button
                onClick={clearStatusFilter}
                className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          
          {dateRangeFilter && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Due Date: {formatDateRange(dateRangeFilter)}
              <button
                onClick={clearDateRangeFilter}
                className="ml-1 hover:bg-secondary-foreground/20 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
