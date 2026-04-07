import React from 'react';
import './GridPanel.css';
import { WEEKDAY_LABELS } from '../constants/calendar';

const getCellDate = (dateObj) => new Date(dateObj.year, dateObj.month, dateObj.day);

const buildAriaLabel = (dayObj) => {
  const fullDate = getCellDate(dayObj).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const outsideMonthLabel = dayObj.isCurrentMonth ? '' : ', outside current month';
  const holidayLabel = dayObj.holiday ? `, ${dayObj.holiday}` : '';

  return `${fullDate}${holidayLabel}${outsideMonthLabel}`;
};

const GridPanel = ({
  gridDays,
  selectedRange,
  activeRange,
  handleDayClick,
  handleDayHover,
}) => {
  const isDateInRange = (dateObj) => {
    if (!activeRange) {
      return false;
    }

    const candidateDate = getCellDate(dateObj);
    return candidateDate >= activeRange.start && candidateDate <= activeRange.end;
  };

  const isDateEdge = (dateObj) => {
    const candidateTime = getCellDate(dateObj).getTime();
    if (selectedRange.start?.getTime() === candidateTime) {
      return 'start';
    }

    if (selectedRange.end?.getTime() === candidateTime) {
      return 'end';
    }

    return '';
  };

  return (
    <section className="grid-panel" aria-label="Calendar date grid">
      <div className="days-header">
        {WEEKDAY_LABELS.map((day, idx) => (
          <div key={day} className={`day-name ${idx >= 5 ? 'weekend-day' : ''}`}>
            {day}
          </div>
        ))}
      </div>

      <div className="days-grid" onMouseLeave={() => handleDayHover(null)}>
        {gridDays.map((dayObj, index) => {
          const inRange = isDateInRange(dayObj);
          const edge = isDateEdge(dayObj);
          const isWeekend = index % 7 === 5 || index % 7 === 6;

          const classes = [
            'grid-cell',
            !dayObj.isCurrentMonth ? 'not-current-month' : '',
            dayObj.isCurrentMonth && isWeekend ? 'cell-weekend' : '',
            dayObj.isToday ? 'is-today' : '',
            inRange ? 'in-range' : '',
            activeRange?.isPreview && inRange ? 'in-preview' : '',
            edge ? `edge-${edge}` : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={`${dayObj.year}-${dayObj.month}-${dayObj.day}-${index}`}
              className={classes}
              type="button"
              onClick={() => handleDayClick(dayObj)}
              onMouseEnter={() => handleDayHover(dayObj)}
              onFocus={() => handleDayHover(dayObj)}
              aria-label={buildAriaLabel(dayObj)}
              aria-pressed={Boolean(edge)}
              aria-current={dayObj.isToday ? 'date' : undefined}
              title={dayObj.holiday ?? `Select ${dayObj.day}`}
            >
              <div className="day-wrapper">
                <div className="day-number">{dayObj.day}</div>
                {dayObj.holiday ? <div className="holiday-dot" aria-hidden="true"></div> : null}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default GridPanel;
