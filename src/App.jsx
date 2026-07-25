import { useState } from 'react';
import { useData } from './hooks/useData';
import { OverviewTab } from './components/OverviewTab';
import { ChecklistsTab } from './components/ChecklistsTab';
import { StudentsTab } from './components/StudentsTab';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const data = useData();

  if (!data.isLoaded) {
    return <div className="loading">Lädt...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Schüler-Rücklauf</h1>
        <p className="subtitle">Checklisten für deine Klasse</p>
      </header>

      <div className="app-container">
        <nav className="tab-navigation">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📋 Übersicht
          </button>
          <button
            className={`tab-button ${activeTab === 'checklists' ? 'active' : ''}`}
            onClick={() => setActiveTab('checklists')}
          >
            📝 Listen
          </button>
          <button
            className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            👥 Schüler
          </button>
        </nav>

        <main className="tab-content-area">
          {activeTab === 'overview' && (
            <OverviewTab
              students={data.students}
              checklists={data.checklists}
              checkmarks={data.checkmarks}
              toggleCheckmark={data.toggleCheckmark}
              checkAllInChecklist={data.checkAllInChecklist}
              resetChecklist={data.resetChecklist}
              getChecklistProgress={data.getChecklistProgress}
              getChecklistStatus={data.getChecklistStatus}
            />
          )}

          {activeTab === 'checklists' && (
            <ChecklistsTab
              checklists={data.checklists}
              addChecklist={data.addChecklist}
              updateChecklist={data.updateChecklist}
              deleteChecklist={data.deleteChecklist}
              getChecklistProgress={data.getChecklistProgress}
              getChecklistStatus={data.getChecklistStatus}
            />
          )}

          {activeTab === 'students' && (
            <StudentsTab
              students={data.students}
              addStudent={data.addStudent}
              updateStudent={data.updateStudent}
              deleteStudent={data.deleteStudent}
            />
          )}
        </main>
      </div>

      <footer className="app-footer">
        <p>💾 Daten werden automatisch lokal gespeichert</p>
      </footer>
    </div>
  );
}
