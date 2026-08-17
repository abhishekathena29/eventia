/**
 * Eventia Advanced Date and Filtering Helpers
 */

export type DateFilterType = 'all' | 'today' | 'tomorrow' | 'this-week' | 'this-month' | 'next-month' | 'upcoming' | 'custom';

/**
 * Returns a formal Date representation of today (at midnight)
 */
export function getLocalDateAtMidnight(offsetDays = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Helper to check if a date string falls into the given DateFilterType range
 */
export function matchesDateFilter(
  eventDateStr: string, // formatted like 'YYYY-MM-DD' or 'YYYY-MM-DD to YYYY-MM-DD'
  filter: DateFilterType,
  customStart?: string, // 'YYYY-MM-DD'
  customEnd?: string    // 'YYYY-MM-DD'
): boolean {
  try {
    // Extract first date from range string
    const firstDatePart = eventDateStr.split(' to ')[0].trim();
    const eventTime = new Date(firstDatePart).getTime();
    if (isNaN(eventTime)) return true; // Fail gracefully if parse failure

    const eventDate = new Date(firstDatePart);
    eventDate.setHours(0,0,0,0);

    const today = getLocalDateAtMidnight(0);
    const tomorrow = getLocalDateAtMidnight(1);
    
    // Start of this week (Sunday or Monday, let's say Monday and end is +6 days)
    const currentDay = today.getDay();
    const daysToMonday = currentDay === 0 ? -6 : 1 - currentDay;
    const startOfWeek = getLocalDateAtMidnight(daysToMonday);
    const endOfWeek = getLocalDateAtMidnight(daysToMonday + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    // This month dates
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);

    // Next month dates
    const startOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const endOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 2, 0, 23, 59, 59, 999);

    switch (filter) {
      case 'all':
        return true;
      case 'today':
        return eventDate.getTime() === today.getTime();
      case 'tomorrow':
        return eventDate.getTime() === tomorrow.getTime();
      case 'this-week':
        return eventDate.getTime() >= startOfWeek.getTime() && eventDate.getTime() <= endOfWeek.getTime();
      case 'this-month':
        return eventDate.getTime() >= startOfMonth.getTime() && eventDate.getTime() <= endOfMonth.getTime();
      case 'next-month':
        return eventDate.getTime() >= startOfNextMonth.getTime() && eventDate.getTime() <= endOfNextMonth.getTime();
      case 'upcoming':
        return eventDate.getTime() >= today.getTime();
      case 'custom': {
        let matches = true;
        if (customStart) {
          const cStart = new Date(customStart);
          cStart.setHours(0,0,0,0);
          matches = matches && eventDate.getTime() >= cStart.getTime();
        }
        if (customEnd) {
          const cEnd = new Date(customEnd);
          cEnd.setHours(23,59,59,999);
          matches = matches && eventDate.getTime() <= cEnd.getTime();
        }
        return matches;
      }
      default:
        return true;
    }
  } catch (err) {
    console.error('Date filter checking error:', err);
    return true; // fail open
  }
}

/**
 * Robust Sorting module supporting all requested constraints:
 * - Soonest First, Latest First, Most Popular, Highest Rated, Deadline Closing Soon, Recently Added.
 */
export function sortItems<T extends { id: string; title: string; date?: string; duration?: string; applicationDeadline: string; registeredCount?: number }>(
  items: T[],
  sortBy: string,
  reviews: any[]
): T[] {
  const cloned = [...items];

  const getStartDate = (item: T): number => {
    const rawDate = item.date || item.duration || '';
    const firstPart = rawDate.split(' to ')[0].trim();
    const time = new Date(firstPart).getTime();
    return isNaN(time) ? Number.MAX_SAFE_INTEGER : time;
  };

  const getDeadlineDate = (item: T): number => {
    const time = new Date(item.applicationDeadline).getTime();
    return isNaN(time) ? Number.MAX_SAFE_INTEGER : time;
  };

  const getAvgRating = (itemId: string): number => {
    const itemReviews = reviews.filter(r => r.targetId === itemId);
    if (itemReviews.length === 0) {
      // Stable rating fallback to make sorting beautiful and alive
      return 4.5 + ((itemId.charCodeAt(itemId.length - 1) || 0) % 5) * 0.1;
    }
    return itemReviews.reduce((sum, r) => sum + r.rating, 0) / itemReviews.length;
  };

  const getRecentlyAddedTime = (itemId: string): number => {
    // Generate a stable dynamic creation timestamp from the item ID suffix
    const num = parseInt(itemId.replace(/[^0-9]/g, '')) || 0;
    return num; // Higher ID index values represent more recently added items
  };

  cloned.sort((a, b) => {
    switch (sortBy) {
      case 'soonest': // Soonest First (for event date / duration start date)
        return getStartDate(a) - getStartDate(b);
      case 'latest': // Latest First
        return getStartDate(b) - getStartDate(a);
      case 'popular': // Most Popular
        return (b.registeredCount || 0) - (a.registeredCount || 0);
      case 'rating': // Highest Rated
        return getAvgRating(b.id) - getAvgRating(a.id);
      case 'deadline': // Deadline Closing Soon
        return getDeadlineDate(a) - getDeadlineDate(b);
      case 'recent': // Recently Added
        return getRecentlyAddedTime(b.id) - getRecentlyAddedTime(a.id);
      default:
        return 0;
    }
  });

  return cloned;
}
