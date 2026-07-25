import { useState, useEffect } from 'react';

const STORAGE_KEY = 'schueler-ruecklauf-data';

const INITIAL_DATA = {
  students: [
    { id: 1, name: 'Anna Schmidt' },
    { id: 2, name: 'Ben Müller' },
    { id: 3, name: 'Clara Weber' },
    { id: 4, name: 'David Fischer' },
    { id: 5, name: 'Emma Wagner' },
    { id: 6, name: 'Felix Bauer' },
    { id: 7, name: 'Greta Hoffmann' },
    { id: 8, name: 'Henrik Köhler' },
    { id: 9, name: 'Iris Schäfer' },
    { id: 10, name: 'Jonas Krämer' },
  ],
  checklists: [
    { id: 1, name: 'Buchgeld', description: 'Bezahlung für Schulbücher' },
    { id: 2, name: 'Einverständniserklärung', description: 'Unterschrift erforderlich' },
    { id: 3, name: 'Ausflug angemeldet', description: 'Anmeldung für Klassenfahrt' },
  ],
  checkmarks: {},
};

export function useData() {
  const [students, setStudents] = useState([]);
  const [checklists, setChecklists] = useState([]);
  const [checkmarks, setCheckmarks] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setStudents(data.students || INITIAL_DATA.students);
        setChecklists(data.checklists || INITIAL_DATA.checklists);
        setCheckmarks(data.checkmarks || INITIAL_DATA.checkmarks);
      } catch (e) {
        console.error('Error loading data:', e);
        loadInitialData();
      }
    } else {
      loadInitialData();
    }
    setIsLoaded(true);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ students, checklists, checkmarks })
      );
    }
  }, [students, checklists, checkmarks, isLoaded]);

  function loadInitialData() {
    setStudents(INITIAL_DATA.students);
    setChecklists(INITIAL_DATA.checklists);
    setCheckmarks(INITIAL_DATA.checkmarks);
  }

  function addStudent(name) {
    const newId = Math.max(...students.map(s => s.id), 0) + 1;
    setStudents([...students, { id: newId, name }]);
  }

  function updateStudent(id, name) {
    setStudents(students.map(s => (s.id === id ? { ...s, name } : s)));
  }

  function deleteStudent(id) {
    setStudents(students.filter(s => s.id !== id));
    // Remove all checkmarks for this student
    const newCheckmarks = { ...checkmarks };
    Object.keys(newCheckmarks).forEach(key => {
      if (newCheckmarks[key][id] !== undefined) {
        delete newCheckmarks[key][id];
      }
    });
    setCheckmarks(newCheckmarks);
  }

  function addChecklist(name, description = '') {
    const newId = Math.max(...checklists.map(c => c.id), 0) + 1;
    setChecklists([...checklists, { id: newId, name, description }]);
    // Initialize checkmarks for new checklist
    const newCheckmarks = { ...checkmarks };
    newCheckmarks[newId] = {};
    setCheckmarks(newCheckmarks);
  }

  function updateChecklist(id, name, description) {
    setChecklists(
      checklists.map(c => (c.id === id ? { ...c, name, description } : c))
    );
  }

  function deleteChecklist(id) {
    setChecklists(checklists.filter(c => c.id !== id));
    const newCheckmarks = { ...checkmarks };
    delete newCheckmarks[id];
    setCheckmarks(newCheckmarks);
  }

  function toggleCheckmark(checklistId, studentId) {
    const newCheckmarks = { ...checkmarks };
    if (!newCheckmarks[checklistId]) {
      newCheckmarks[checklistId] = {};
    }
    newCheckmarks[checklistId][studentId] = !newCheckmarks[checklistId][studentId];
    setCheckmarks(newCheckmarks);
  }

  function checkAllInChecklist(checklistId) {
    const newCheckmarks = { ...checkmarks };
    if (!newCheckmarks[checklistId]) {
      newCheckmarks[checklistId] = {};
    }
    students.forEach(s => {
      newCheckmarks[checklistId][s.id] = true;
    });
    setCheckmarks(newCheckmarks);
  }

  function resetChecklist(checklistId) {
    const newCheckmarks = { ...checkmarks };
    newCheckmarks[checklistId] = {};
    setCheckmarks(newCheckmarks);
  }

  function getChecklistProgress(checklistId) {
    if (students.length === 0) return 0;
    const marks = checkmarks[checklistId] || {};
    const checked = Object.values(marks).filter(Boolean).length;
    return Math.round((checked / students.length) * 100);
  }

  function getChecklistStatus(checklistId) {
    const marks = checkmarks[checklistId] || {};
    const completed = students.filter(s => marks[s.id]).length;
    const total = students.length;
    return { completed, total };
  }

  return {
    students,
    checklists,
    checkmarks,
    isLoaded,
    addStudent,
    updateStudent,
    deleteStudent,
    addChecklist,
    updateChecklist,
    deleteChecklist,
    toggleCheckmark,
    checkAllInChecklist,
    resetChecklist,
    getChecklistProgress,
    getChecklistStatus,
    loadInitialData,
  };
}
