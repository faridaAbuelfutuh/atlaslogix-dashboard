import { format, parseISO } from 'date-fns';

export const formatDate = (dateString: string | Date, formatStr: string = 'MMM d, yyyy h:mm a'): string => {
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  return format(date, formatStr);
};