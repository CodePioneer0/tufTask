import React from 'react';
import './CalendarHeader.css';

const CalendarHeader = ({
  currentMonth,
  currentYear,
  monthLabel,
  nextMonth,
  prevMonth,
  jumpToToday,
  theme,
  toggleTheme,
  activeRange,
}) => {
  const rangeBadge = activeRange
    ? `${activeRange.dayCount} day${activeRange.dayCount > 1 ? 's' : ''}${activeRange.isPreview ? ' preview' : ' selected'}`
    : 'No range selected';

  return (
    <div className="calendar-header-wrapper">
      <div className="top-bar">
        <div className="date-display-top">
          <p className="calendar-eyebrow">Interactive Wall Planner</p>
          <h1 className="month-text-top">{monthLabel}</h1>
          <p className="year-text-top">
            {`Month ${currentMonth + 1}, ${currentYear}`}
          </p>
        </div>

        <div className="header-actions">
          <span className={`range-pill ${activeRange ? 'is-active' : ''}`}>{rangeBadge}</span>
          <div className="month-nav-top">
            <button
              className="nav-btn secondary-btn"
              type="button"
              onClick={jumpToToday}
              aria-label="Jump to current month"
            >
              Today
            </button>
            <button
              className="nav-btn theme-btn"
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
            <button
              className="nav-btn dark-btn"
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
            >
              {'<'}
            </button>
            <button
              className="nav-btn dark-btn"
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
            >
              {'>'}
            </button>
          </div>
        </div>
      </div>

      <div className="calendar-header">
        <img src="/hero.png" alt="A climber overlooking mountains" className="hero-image" />
        <div className="blue-overlay" aria-hidden="true"></div>
      </div>
    </div>
  );
};

export default CalendarHeader;
