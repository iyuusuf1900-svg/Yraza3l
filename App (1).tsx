
import React, { useState, useEffect } from 'react';
import { Section } from './types';
import Navigation from './components/Navigation';
import TaskManager from './components/TaskManager';
import WorkoutTracker from './components/WorkoutTracker';
import AICoach from './components/AICoach';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.TASKS);

  useEffect(() => {
    const saved = localStorage.getItem('yraza3_last_section');
    if (saved && Object.values(Section).includes(saved as Section)) {
      setActiveSection(saved as Section);
    }
  }, []);

  const handleSectionChange = (section: Section) => {
    setActiveSection(section);
    localStorage.setItem('yraza3_last_section', section);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400">
            yraza3
          </h1>
        </div>
        <div className="hidden md:block text-sm text-slate-400 font-medium tracking-wide">
          FUEL YOUR AMBITION
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 pb-24 md:pb-8">
        <div className="max-w-4xl mx-auto h-full">
          {activeSection === Section.TASKS && <TaskManager />}
          {activeSection === Section.WORKOUTS && <WorkoutTracker />}
          {activeSection === Section.COACH && <AICoach />}
        </div>
      </main>

      <Navigation activeSection={activeSection} setActiveSection={handleSectionChange} />
    </div>
  );
};

export default App;
