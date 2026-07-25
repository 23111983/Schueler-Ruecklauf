import { useState } from 'react';
import { ProgressBar } from './ProgressBar';

export function ChecklistsTab({
  checklists,
  addChecklist,
  updateChecklist,
  deleteChecklist,
  getChecklistProgress,
  getChecklistStatus,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editId) {
      updateChecklist(editId, formData.name, formData.description);
      setEditId(null);
    } else {
      addChecklist(formData.name, formData.description);
    }

    setFormData({ name: '', description: '' });
    setShowForm(false);
  }

  function handleEdit(checklist) {
    setEditId(checklist.id);
    setFormData({ name: checklist.name, description: checklist.description });
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditId(null);
    setFormData({ name: '', description: '' });
  }

  return (
    <div className="tab-content">
      <h2>📝 Listen</h2>

      {/* Form */}
      {showForm && (
        <div className="form-section">
          <h3>{editId ? 'Checkliste bearbeiten' : 'Neue Checkliste'}</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Listennamen (z.B. Buchgeld)"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="form-input"
              autoFocus
            />
            <textarea
              placeholder="Beschreibung (optional)"
              value={formData.description}
              onChange={e =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="form-textarea"
            ></textarea>
            <div className="form-buttons">
              <button type="submit" className="btn btn-primary">
                {editId ? 'Speichern' : 'Erstellen'}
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
          + Neue Checkliste
        </button>
      )}

      {/* Checklists List */}
      {checklists.length === 0 ? (
        <div className="empty-state">
          <p>Keine Checklisten vorhanden. Erstelle eine neue!</p>
        </div>
      ) : (
        <div className="checklists-grid">
          {checklists.map(checklist => {
            const progress = getChecklistProgress(checklist.id);
            const { completed, total } = getChecklistStatus(checklist.id);

            return (
              <div key={checklist.id} className="checklist-card">
                <div className="card-header">
                  <h4>{checklist.name}</h4>
                  <div className="card-actions">
                    <button
                      className="btn-icon edit"
                      onClick={() => handleEdit(checklist)}
                      title="Bearbeiten"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => deleteChecklist(checklist.id)}
                      title="Löschen"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                {checklist.description && (
                  <p className="card-description">{checklist.description}</p>
                )}
                <ProgressBar progress={progress} />
                <p className="status-text">
                  {completed}/{total} abgehakt
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
