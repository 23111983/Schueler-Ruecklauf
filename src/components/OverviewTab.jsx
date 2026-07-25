import { useState } from 'react';
import { ProgressBar } from './ProgressBar';

export function OverviewTab({
  students,
  checklists,
  checkmarks,
  toggleCheckmark,
  checkAllInChecklist,
  resetChecklist,
  getChecklistProgress,
  getChecklistStatus,
}) {
  const [selectedChecklistId, setSelectedChecklistId] = useState(
    checklists.length > 0 ? checklists[0].id : null
  );
  const [filter, setFilter] = useState('all'); // 'all', 'open', 'done'
  const [searchTerm, setSearchTerm] = useState('');

  const selectedChecklist = checklists.find(c => c.id === selectedChecklistId);
  const checklistMarks = checkmarks[selectedChecklistId] || {};
  const progress = getChecklistProgress(selectedChecklistId);
  const { completed, total } = getChecklistStatus(selectedChecklistId);

  let filteredStudents = students;
  if (filter === 'open') {
    filteredStudents = students.filter(s => !checklistMarks[s.id]);
  } else if (filter === 'done') {
    filteredStudents = students.filter(s => checklistMarks[s.id]);
  }

  if (searchTerm) {
    filteredStudents = filteredStudents.filter(s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="tab-content">
      <h2>📋 Übersicht</h2>

      {checklists.length === 0 ? (
        <div className="empty-state">
          <p>Keine Checklisten vorhanden. Erstelle eine in den "Listen"!</p>
        </div>
      ) : (
        <>
          {/* Checklist Selection */}
          <div className="checklist-selector">
            <label>Checkliste:</label>
            <select
              value={selectedChecklistId}
              onChange={e => setSelectedChecklistId(Number(e.target.value))}
            >
              {checklists.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Progress Section */}
          {selectedChecklist && (
            <div className="progress-section">
              <h3>{selectedChecklist.name}</h3>
              {selectedChecklist.description && (
                <p className="checklist-description">{selectedChecklist.description}</p>
              )}
              <ProgressBar progress={progress} />
              <p className="status-text">
                {completed} von {total} Schüler
              </p>
            </div>
          )}

          {/* Controls */}
          <div className="controls">
            <button
              className="btn btn-primary"
              onClick={() => checkAllInChecklist(selectedChecklistId)}
            >
              ✓ Alle abhaken
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => resetChecklist(selectedChecklistId)}
            >
              ↻ Zurücksetzen
            </button>
          </div>

          {/* Filter */}
          <div className="filter-section">
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Alle
              </button>
              <button
                className={`filter-btn ${filter === 'open' ? 'active' : ''}`}
                onClick={() => setFilter('open')}
              >
                Offen
              </button>
              <button
                className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
                onClick={() => setFilter('done')}
              >
                Erledigt
              </button>
            </div>
            <input
              type="text"
              placeholder="Schüler suchen..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Student List */}
          <div className="student-checklist">
            {filteredStudents.length === 0 ? (
              <p className="empty-state">
                {searchTerm
                  ? 'Keine Schüler gefunden'
                  : 'Keine Schüler in dieser Kategorie'}
              </p>
            ) : (
              filteredStudents.map(student => (
                <div
                  key={student.id}
                  className={`student-item ${
                    checklistMarks[student.id] ? 'checked' : ''
                  }`}
                  onClick={() =>
                    toggleCheckmark(selectedChecklistId, student.id)
                  }
                >
                  <input
                    type="checkbox"
                    checked={checklistMarks[student.id] || false}
                    onChange={() =>
                      toggleCheckmark(selectedChecklistId, student.id)
                    }
                    onClick={e => e.stopPropagation()}
                  />
                  <span>{student.name}</span>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
