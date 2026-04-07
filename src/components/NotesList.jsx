import React from 'react';
import NoteItem from './NoteItem';
// import { searchForWorkspaceRoot } from 'vite';

function NotesList({ notes, onDelete, onArchive, searchKeyword, dataTestId = 'notes-list' }) {
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list__empty-message" data-testid={`${dataTestId}-empty`}>
        Tidak ada catatan
      </div>
    );
  }

  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const groupKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(note);
    return groups;
  }, {});

  const formatGroupHeader = (groupKey) => {
    const [year, month] = groupKey.split('-');
    const date = new Date(year, parseInt(month) - 1, 1);
    return `${date.toLocaleString('id-ID', { month: 'long' })} ${year}`;
  };

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {Object.entries(groupedNotes).map(([groupKey, notesGroup]) => (
        <section key={groupKey} data-testid={`${groupKey}-group`} className='notes-group' >
          <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>
            {formatGroupHeader(groupKey)}
          </h3>
          <span data-testid={`${groupKey}-group-count`} style={{ display: 'block', marginBottom: '15px', fontSize: '0.9rem', color: 'gray' }}>
            {notesGroup.length} catatan
          </span>

          <div className="notes-group__items" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {notesGroup.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;
