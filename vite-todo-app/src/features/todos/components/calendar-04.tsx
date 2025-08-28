import * as React from "react"
import { type DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"

// modified from shadcn/ui calendar-04 component

interface Calendar04Props {
  selectedDateRange?: DateRange;
  onDateRangeSelect: (dateRange: DateRange | undefined) => void;
}

export default function Calendar04({ selectedDateRange, onDateRangeSelect }: Calendar04Props) {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(selectedDateRange)

  React.useEffect(() => {
    setDateRange(selectedDateRange)
  }, [selectedDateRange])

  const handleDateSelect = (newDateRange: DateRange | undefined) => {
    setDateRange(newDateRange)
    onDateRangeSelect(newDateRange)
  }

  return (
    <Calendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={handleDateSelect}
      className="rounded-lg border shadow-sm"
    />
  )
}
