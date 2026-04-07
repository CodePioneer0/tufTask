import React from 'react';
import NotesPanel from './NotesPanel';
import GridPanel from './GridPanel';

const CalendarBody = ({
  monthLabel,
  notesText,
  setNotesText,
  gridDays,
  selectedRange,
  activeRange,
  handleDayClick,
  handleDayHover,
}) => {
  return (
    <>
      <NotesPanel
        monthLabel={monthLabel}
        notesText={notesText}
        setNotesText={setNotesText}
      />
      <GridPanel
        gridDays={gridDays}
        selectedRange={selectedRange}
        activeRange={activeRange}
        handleDayClick={handleDayClick}
        handleDayHover={handleDayHover}
      />
    </>
  );
};

export default CalendarBody;
