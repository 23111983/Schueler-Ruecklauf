import { useState } from 'react';

export function StudentsTab({
  students,
  addStudent,
  updateStudent,
  deleteStudent,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formName, setFormName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editId) {
      updateStudent(editId, formName);
      setEditId(null);
    } else {
      addStudent(formName);
    }

    setFormName('');
    setShowForm(false);
  }

  function handleEdit(student) {
    setEditId(student.id);
    setFormName(student.name);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditId(null);
    setFormName('');
  }

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="tab-content">
      <h2>👥 Schüler</h2>

      {/* Form */}
      {showForm && (
        <div className="form-section">
          <h3>{editId ? 'Schüler bearbeiten' : 'Neuer Schüler'}</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name des Schülers"
              value={formName}
              onChange={e => setFormName(e.target.value)}
              className="form-input"
              autoFocus
            />
            <div className="form-buttons">
              <button type="submit" className="btn btn-primary">
                {editId ? 'Speichern' : 'Hinzufügen'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Abbrechen
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Button to show form */}
      {!showForm && (
        <button
          className="btn btn-primary btn-large"
          onClick={() => setShowForm(true)}
        >
          + Schüler hinzufügen
        </button>
      )}

      {/* Search */}
      {students.length > 0 && (
        <input
          type="text"
          placeholder="Schüler suchen..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />
      )}

      {/* Students List */}
      {students.length === 0 ? (
        <div className="empty-state">
          <p>Keine Schüler vorhanden. Füge einen hinzu!</p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          <p>Keine Schüler gefunden.</p>
        </div>
      ) : (
        <div className="students-list">
          {filteredStudents.map(student => (
            <div key={student.id} className="student-card">
              <div className="student-info">
                <span className="student-name">{student.name}</span>
              </div>
              <div className="student-actions">
                <button
                  className="btn-icon edit"
                  onClick={() => handleEdit(student)}
                  title="Bearbeiten"
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  onClick={() => deleteStudent(student.id)}
                  title="Löschen"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="student-count">
        Insgesamt: {students.length} Schüler
      </div>
    </div>
  );
}
