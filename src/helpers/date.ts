const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const displayDateAsMonthYear = (date: Date | null) => {
  return date ? `${months[date.getMonth()]} ${date.getFullYear()}` : 'Present';
};

// Shows a single month (e.g. "Apr 2026") when start and end fall in the same month.
export const displayDateRange = (start: Date, end: Date | null) => {
  const from = displayDateAsMonthYear(start);
  const to = displayDateAsMonthYear(end);
  return from === to ? from : `${from} - ${to}`;
};
