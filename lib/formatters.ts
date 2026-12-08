import { OPENING_HOURS } from '@/data/wokData';
import type { DailyOpeningRule, WeekdayIndex } from '@/types/restaurant';

/**
 * Formats integer paise (100 paise = ₹1) into Indian numbering format (e.g., 538500 -> "₹5,385").
 * Displays paise decimals only when not a whole rupee.
 */
export function formatInrFromPaise(paise: number): string {
  if (!Number.isFinite(paise) || paise < 0) {
    return '₹0';
  }
  const roundedPaise = Math.round(paise);
  const hasSubunits = roundedPaise % 100 !== 0;
  const rupees = roundedPaise / 100;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasSubunits ? 2 : 0,
    maximumFractionDigits: hasSubunits ? 2 : 0,
  }).format(rupees);
}

/** Formats minutes past midnight (including >= 1440 for past-midnight closing) into "23:30" or "01:00". */
export function formatClock24(totalMinutes: number): string {
  const normalized = ((Math.floor(totalMinutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export interface OpeningStatusResult {
  isOpen: boolean;
  label: string;
  closesAt?: string;
  nextOpenDayLabel?: string;
}

/**
 * Evaluates live Open/Closed status from a single configurable opening-hours table.
 * Correctly handles service hours extending past midnight (e.g., Fri 18:30 -> Sat 02:00).
 */
export function getOpeningStatus(
  now: Date,
  schedule: readonly DailyOpeningRule[] = OPENING_HOURS,
): OpeningStatusResult {
  const ruleByDay = new Map<WeekdayIndex, DailyOpeningRule>();
  for (const rule of schedule) {
    ruleByDay.set(rule.day, rule);
  }

  const todayIdx = now.getDay() as WeekdayIndex;
  const yesterdayIdx = ((todayIdx + 6) % 7) as WeekdayIndex;
  const currentMins = now.getHours() * 60 + now.getMinutes();

  // 1. Check if yesterday's service extends past midnight into right now.
  const yesterdayRule = ruleByDay.get(yesterdayIdx);
  if (yesterdayRule && !yesterdayRule.isClosed && yesterdayRule.closeMinutes > 1440) {
    const spillOverEnd = yesterdayRule.closeMinutes - 1440;
    if (currentMins < spillOverEnd) {
      const closesAt = formatClock24(yesterdayRule.closeMinutes);
      return {
        isOpen: true,
        label: `OPEN NOW · UNTIL ${closesAt}`,
        closesAt,
      };
    }
  }

  // 2. Check today's service window.
  const todayRule = ruleByDay.get(todayIdx);
  if (todayRule && !todayRule.isClosed) {
    if (currentMins >= todayRule.openMinutes && currentMins < todayRule.closeMinutes) {
      const closesAt = formatClock24(todayRule.closeMinutes);
      return {
        isOpen: true,
        label: `OPEN NOW · UNTIL ${closesAt}`,
        closesAt,
      };
    }
    if (currentMins < todayRule.openMinutes) {
      const opensAt = formatClock24(todayRule.openMinutes);
      return {
        isOpen: false,
        label: `CLOSED · OPENS TODAY ${opensAt}`,
        nextOpenDayLabel: 'TODAY',
      };
    }
  }

  // 3. Find the next open day within 7 days.
  for (let offset = 1; offset <= 7; offset++) {
    const candidateIdx = ((todayIdx + offset) % 7) as WeekdayIndex;
    const candidateRule = ruleByDay.get(candidateIdx);
    if (candidateRule && !candidateRule.isClosed) {
      const opensAt = formatClock24(candidateRule.openMinutes);
      return {
        isOpen: false,
        label: `CLOSED · OPENS ${candidateRule.shortLabel} ${opensAt}`,
        nextOpenDayLabel: candidateRule.shortLabel,
      };
    }
  }

  return {
    isOpen: false,
    label: 'CURRENTLY CLOSED',
  };
}

export interface BookingDateOption {
  isoDate: string;
  dayNumber: number;
  monthShort: string;
  weekdayShort: string;
  isClosed: boolean;
  displayTicketDate: string;
}

const MONTH_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MONTH_TITLE = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_TITLE = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Generates upcoming date chips with closed weekdays disabled from OPENING_HOURS. */
export function getUpcomingBookingDates(
  startDate: Date,
  count: number,
  schedule: readonly DailyOpeningRule[] = OPENING_HOURS,
): BookingDateOption[] {
  const safeCount = Math.max(0, Math.min(31, Math.floor(count)));
  const ruleByDay = new Map<WeekdayIndex, DailyOpeningRule>(
    schedule.map((rule) => [rule.day, rule]),
  );

  const results: BookingDateOption[] = [];
  for (let i = 0; i < safeCount; i++) {
    const d = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate() + i,
    );
    const dayIdx = d.getDay() as WeekdayIndex;
    const rule = ruleByDay.get(dayIdx);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');

    results.push({
      isoDate: `${yyyy}-${mm}-${dd}`,
      dayNumber: d.getDate(),
      monthShort: MONTH_SHORT[d.getMonth()],
      weekdayShort: rule?.shortLabel ?? DAY_TITLE[dayIdx].toUpperCase(),
      isClosed: rule?.isClosed ?? false,
      displayTicketDate: `${DAY_TITLE[dayIdx]}, ${d.getDate()} ${MONTH_TITLE[d.getMonth()]}`,
    });
  }

  return results;
}
