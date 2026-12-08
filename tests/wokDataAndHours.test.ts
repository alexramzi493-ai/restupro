import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISH_BY_ID,
  MENU_CHAPTERS,
  OPENING_HOURS,
  SIGNATURE_HERO_DISHES,
  validateWokData,
} from '../data/wokData';
import {
  formatInrFromPaise,
  getOpeningStatus,
  getUpcomingBookingDates,
} from '../lib/formatters';

test('validateWokData passes with zero referential integrity errors', () => {
  const errors = validateWokData();
  assert.deepEqual(errors, []);
  assert.equal(SIGNATURE_HERO_DISHES.length, 8);
});

test('Menu Book chapter items share canonical prices with DISH_BY_ID', () => {
  for (const chapter of MENU_CHAPTERS) {
    for (const item of chapter.items) {
      if (item.dishId) {
        assert.equal(
          item.pricePaise,
          DISH_BY_ID[item.dishId].pricePaise,
          `Price mismatch on menu item ${item.id}`,
        );
      }
    }
  }
});

test('formatInrFromPaise formats whole rupees and fractional paise using Indian grouping', () => {
  assert.equal(formatInrFromPaise(59500), '₹595');
  assert.equal(formatInrFromPaise(538500), '₹5,385');
  assert.equal(formatInrFromPaise(12500000), '₹1,25,000');
  assert.equal(formatInrFromPaise(59550), '₹595.50');
  assert.equal(formatInrFromPaise(-100), '₹0');
});

test('getOpeningStatus handles open service, closed Mondays, pre-open hours, and past-midnight spillover', () => {
  // Tuesday 20:00 (open 18:30 – 01:00)
  const tueEvening = new Date(2026, 11, 8, 20, 0); // Dec 8, 2026 is Tuesday
  const openStatus = getOpeningStatus(tueEvening, OPENING_HOURS);
  assert.equal(openStatus.isOpen, true);
  assert.equal(openStatus.label, 'OPEN NOW · UNTIL 01:00');

  // Monday 19:00 (Monday is Closed -> opens Tue 18:30)
  const monEvening = new Date(2026, 11, 7, 19, 0); // Dec 7, 2026 is Monday
  const closedMon = getOpeningStatus(monEvening, OPENING_HOURS);
  assert.equal(closedMon.isOpen, false);
  assert.equal(closedMon.label, 'CLOSED · OPENS TUE 18:30');

  // Saturday 01:15 AM (Friday service runs 18:30 -> 02:00 AM spillover!)
  const satEarlyMorning = new Date(2026, 11, 12, 1, 15); // Dec 12, 2026 is Saturday
  const spillover = getOpeningStatus(satEarlyMorning, OPENING_HOURS);
  assert.equal(spillover.isOpen, true);
  assert.equal(spillover.label, 'OPEN NOW · UNTIL 02:00');

  // Wednesday 14:00 (before 18:30 opening)
  const wedAfternoon = new Date(2026, 11, 9, 14, 0);
  const preOpen = getOpeningStatus(wedAfternoon, OPENING_HOURS);
  assert.equal(preOpen.isOpen, false);
  assert.equal(preOpen.label, 'CLOSED · OPENS TODAY 18:30');
});

test('getUpcomingBookingDates marks Mondays closed and preserves chronological dates', () => {
  // Start on Monday, Dec 7, 2026
  const dates = getUpcomingBookingDates(new Date(2026, 11, 7), 10, OPENING_HOURS);
  assert.equal(dates.length, 10);
  assert.equal(dates[0].weekdayShort, 'MON');
  assert.equal(dates[0].isClosed, true);
  assert.equal(dates[1].weekdayShort, 'TUE');
  assert.equal(dates[1].isClosed, false);
  assert.equal(dates[3].displayTicketDate, 'Thu, 10 Dec');
  assert.equal(dates[7].weekdayShort, 'MON');
  assert.equal(dates[7].isClosed, true);
});
