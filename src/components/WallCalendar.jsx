import React from 'react';
import './WallCalendar.css';
import CalendarHeader from './CalendarHeader';
import CalendarBody from './CalendarBody';
import { useCalendar } from '../hooks/useCalendar';

const WallCalendar = () => {
  const {
    currentMonth,
    currentYear,
    monthLabel,
    gridDays,
    nextMonth,
    prevMonth,
    jumpToToday,
    selectedRange,
    activeRange,
    notesText,
    setNotesText,
    theme,
    toggleTheme,
    isFlipping,
    handleDayClick,
    handleDayHover,
  } = useCalendar();

  return (
    <div className="wall-calendar-wrapper">
      <div className="hanger" aria-hidden="true"></div>
      <div className={`wall-calendar ${isFlipping ? 'flipping' : ''}`}>
        <div className="spiral-binding" aria-hidden="true"></div>
        <div className="spiral-wire" aria-hidden="true"></div>

        <CalendarHeader
          currentMonth={currentMonth}
          currentYear={currentYear}
          monthLabel={monthLabel}
          nextMonth={nextMonth}
          prevMonth={prevMonth}
          jumpToToday={jumpToToday}
          theme={theme}
          toggleTheme={toggleTheme}
          activeRange={activeRange}
        />

        <div className="calendar-body-container">
          <CalendarBody
            monthLabel={monthLabel}
            notesText={notesText}
            setNotesText={setNotesText}
            gridDays={gridDays}
            selectedRange={selectedRange}
            activeRange={activeRange}
            handleDayClick={handleDayClick}
            handleDayHover={handleDayHover}
          />
        </div>
      </div>
    </div>
  );
};

export default WallCalendar;
