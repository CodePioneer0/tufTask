import React from 'react';
import './NotesPanel.css';

const NotesPanel = ({
  monthLabel,
  notesText,
  setNotesText,
}) => {
  return (
    <aside className="notes-panel">
      <div className="notes-heading-row">
        <h2 className="notes-title">Monthly Notes</h2>
        <span className="notes-context">{monthLabel}</span>
      </div>

      <textarea
        className="notes-textarea"
        spellCheck={false}
        value={notesText}
        onChange={(event) => setNotesText(event.target.value)}
        aria-label={`Notes for ${monthLabel}`}
      />
    </aside>
  );
};

export default NotesPanel;
