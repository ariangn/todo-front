
/**
 * Combines a Date object and time string into a single DateTime
 * @param date - The date to use
 * @param time - Time string in format "HH:MM:SS"
 * @returns ISO string representation of the combined date and time
 */
export function combineDateAndTime(date: Date, time: string): string {
  const [year, month, day] = date.toISOString().split('T')[0].split('-')
  const [hours, minutes, seconds] = time.split(':')
  
  const combinedDateTime = new Date(
    parseInt(year), 
    parseInt(month) - 1, 
    parseInt(day), 
    parseInt(hours), 
    parseInt(minutes), 
    parseInt(seconds)
  )
  
  return combinedDateTime.toISOString()
}

/**
 * Formats a Date object to HH:MM:SS time string
 * @param date - The date to format
 * @returns Time string in format "HH:MM:SS"
 */
export function formatTimeFromDate(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const seconds = date.getSeconds().toString().padStart(2, '0')
  
  return `${hours}:${minutes}:${seconds}`
}

/**
 * Validates if a date and time combination is in the future
 * @param date - The date to check
 * @param time - Time string in format "HH:MM:SS"
 * @returns true if the combined date/time is in the future
 */
export function isDateTimeInFuture(date: Date, time: string): boolean {
  const combinedDateTime = new Date(combineDateAndTime(date, time))
  const now = new Date()
  return combinedDateTime > now
}
