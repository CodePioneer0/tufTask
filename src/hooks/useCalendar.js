import { useEffect, useMemo, useRef, useState } from 'react';
import { MONTH_NAMES } from '../constants/calendar';

const HOLIDAYS = {
  '0-1': "New Year's Day",
  '1-14': "Valentine's Day",
  '2-17': "St. Patrick's Day",
  '3-1': "April Fool's Day",
  '6-4': 'Independence Day',
  '9-31': 'Halloween',
  '11-25': 'Christmas Day',
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const readStorage = (key, fallbackValue) => {
  if (!canUseStorage()) {
    return fallbackValue;
  }

  try {
    return window.localStorage.getItem(key) ?? fallbackValue;
  } catch {
    return fallbackValue;
  }
};

const writeStorage = (key, value) => {
  if (!canUseStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore write failures from private mode or quota constraints.
  }
};

const toDayDate = (year, month, day) => new Date(year, month, day);
const toUtcDayStamp = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

const normalizeMonthYear = (year, month) => {
  const normalized = new Date(year, month, 1);
  return {
    year: normalized.getFullYear(),
    month: normalized.getMonth(),
  };
};

export function useCalendar(initialDate = new Date()) {
  const [currentDate, setCurrentDate] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const flipTimerRef = useRef(null);

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const monthLabel = `${MONTH_NAMES[currentMonth]} ${currentYear}`;

  const storageKey = `notes-${currentYear}-${currentMonth}`;
  const [notesText, setNotesText] = useState(() => readStorage(storageKey, ''));
  const [theme, setTheme] = useState(() => readStorage('cal-theme', 'light'));

  useEffect(() => {
    setNotesText(readStorage(storageKey, ''));
  }, [storageKey]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('cal-theme', theme);
  }, [theme]);

  useEffect(
    () => () => {
      if (flipTimerRef.current) {
        clearTimeout(flipTimerRef.current);
      }
    },
    [],
  );

  const updateNotes = (value) => {
    setNotesText(value);
    writeStorage(storageKey, value);
  };

  const toggleTheme = () => {
    setTheme((previousTheme) => (previousTheme === 'light' ? 'dark' : 'light'));
  };

  const daysInMonth = useMemo(() => new Date(currentYear, currentMonth + 1, 0).getDate(), [currentYear, currentMonth]);

  const startDayOfMonth = useMemo(() => {
    const day = new Date(currentYear, currentMonth, 1).getDay();
    return day === 0 ? 6 : day - 1; // Monday as first day.
  }, [currentYear, currentMonth]);

  const daysPrevMonth = useMemo(() => new Date(currentYear, currentMonth, 0).getDate(), [currentYear, currentMonth]);

  const previousMonth = useMemo(
    () => normalizeMonthYear(currentYear, currentMonth - 1),
    [currentYear, currentMonth],
  );
  const nextMonth = useMemo(
    () => normalizeMonthYear(currentYear, currentMonth + 1),
    [currentYear, currentMonth],
  );

  const gridDays = useMemo(() => {
    const days = [];
    const today = new Date();
    const todayAtMidnight = toDayDate(today.getFullYear(), today.getMonth(), today.getDate());

    for (let i = startDayOfMonth - 1; i >= 0; i -= 1) {
      days.push({
        day: daysPrevMonth - i,
        month: previousMonth.month,
        year: previousMonth.year,
        isCurrentMonth: false,
        holiday: null,
        isToday: false,
      });
    }

    for (let i = 1; i <= daysInMonth; i += 1) {
      const currentDayDate = toDayDate(currentYear, currentMonth, i);
      days.push({
        day: i,
        month: currentMonth,
        year: currentYear,
        isCurrentMonth: true,
        holiday: HOLIDAYS[`${currentMonth}-${i}`] ?? null,
        isToday: currentDayDate.getTime() === todayAtMidnight.getTime(),
      });
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i += 1) {
      days.push({
        day: i,
        month: nextMonth.month,
        year: nextMonth.year,
        isCurrentMonth: false,
        holiday: null,
        isToday: false,
      });
    }

    return days;
  }, [
    currentMonth,
    currentYear,
    daysInMonth,
    daysPrevMonth,
    nextMonth.month,
    nextMonth.year,
    previousMonth.month,
    previousMonth.year,
    startDayOfMonth,
  ]);

  const triggerFlipTransition = (updateDate) => {
    if (flipTimerRef.current) {
      clearTimeout(flipTimerRef.current);
    }

    setIsFlipping(true);
    flipTimerRef.current = setTimeout(() => {
      setCurrentDate((previousDate) => updateDate(previousDate));
      setIsFlipping(false);
    }, 310);
  };

  const changeMonth = (offset) => {
    triggerFlipTransition(
      (previousDate) => new Date(previousDate.getFullYear(), previousDate.getMonth() + offset, 1),
    );
  };

  const goToNextMonth = () => changeMonth(1);
  const goToPreviousMonth = () => changeMonth(-1);

  const jumpToToday = () => {
    triggerFlipTransition(() => {
      const today = new Date();
      return new Date(today.getFullYear(), today.getMonth(), 1);
    });
  };

  const handleDayClick = (dayObj) => {
    const clickedDate = toDayDate(dayObj.year, dayObj.month, dayObj.day);
    setHoverDate(null);

    setSelectedRange((previousRange) => {
      if (!previousRange.start || previousRange.end) {
        return { start: clickedDate, end: null };
      }

      if (clickedDate < previousRange.start) {
        return { start: clickedDate, end: previousRange.start };
      }

      return { start: previousRange.start, end: clickedDate };
    });
  };

  const handleDayHover = (dayObj) => {
    if (!selectedRange.start || selectedRange.end) {
      return;
    }

    if (!dayObj) {
      setHoverDate(null);
      return;
    }

    setHoverDate(toDayDate(dayObj.year, dayObj.month, dayObj.day));
  };

  const activeRange = useMemo(() => {
    if (!selectedRange.start) {
      return null;
    }

    const rangeEnd = selectedRange.end ?? hoverDate ?? selectedRange.start;
    const normalizedStart = selectedRange.start <= rangeEnd ? selectedRange.start : rangeEnd;
    const normalizedEnd = selectedRange.start <= rangeEnd ? rangeEnd : selectedRange.start;

    return {
      start: normalizedStart,
      end: normalizedEnd,
      dayCount:
        Math.floor((toUtcDayStamp(normalizedEnd) - toUtcDayStamp(normalizedStart)) / MS_PER_DAY) + 1,
      isPreview: !selectedRange.end && Boolean(hoverDate),
      isComplete: Boolean(selectedRange.end),
    };
  }, [hoverDate, selectedRange.end, selectedRange.start]);

  const selectedRangeLabel = useMemo(() => {
    if (!activeRange) {
      return 'Select a start date, then choose an end date.';
    }

    const dayLabel = activeRange.dayCount === 1 ? 'day' : 'days';

    if (activeRange.dayCount === 1) {
      return `${DATE_FORMATTER.format(activeRange.start)} (${activeRange.dayCount} ${dayLabel})`;
    }

    const previewLabel = activeRange.isPreview ? ' preview' : '';
    return `${DATE_FORMATTER.format(activeRange.start)} - ${DATE_FORMATTER.format(activeRange.end)} (${activeRange.dayCount} ${dayLabel}${previewLabel})`;
  }, [activeRange]);

  const clearSelection = () => {
    setSelectedRange({ start: null, end: null });
    setHoverDate(null);
  };

  return {
    currentDate,
    currentMonth,
    currentYear,
    monthLabel,
    gridDays,
    nextMonth: goToNextMonth,
    prevMonth: goToPreviousMonth,
    jumpToToday,
    selectedRange,
    activeRange,
    selectedRangeLabel,
    clearSelection,
    notesText,
    setNotesText: updateNotes,
    theme,
    toggleTheme,
    isFlipping,
    handleDayClick,
    handleDayHover,
  };
}
