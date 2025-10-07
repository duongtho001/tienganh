
import React, { useState, useMemo } from 'react';
import { Unit, Activity as ActivityType } from './types';
import { units as curriculumUnits } from './data/curriculum';
import UnitSelector from './components/UnitSelector';
import UnitView from './components/UnitView';
import ActivityHost from './components/ActivityHost';
import { StarIcon } from './components/icons/StarIcon';

type ViewState = 'unit_selection' | 'unit_view' | 'activity_view';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('unit_selection');
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ActivityType | null>(null);

  const handleSelectUnit = (unit: Unit) => {
    setSelectedUnit(unit);
    setView('unit_view');
  };

  const handleStartActivity = (activity: ActivityType) => {
    setSelectedActivity(activity);
    setView('activity_view');
  };

  const handleGoBack = () => {
    if (view === 'activity_view') {
      setView('unit_view');
      setSelectedActivity(null);
    } else if (view === 'unit_view') {
      setView('unit_selection');
      setSelectedUnit(null);
    }
  };

  const headerTitle = useMemo(() => {
    if (view === 'unit_selection') return 'English Global Success - Grade 3';
    if (view === 'unit_view' && selectedUnit) return `Unit ${selectedUnit.id.substring(1)}: ${selectedUnit.title}`;
    if (view === 'activity_view' && selectedActivity) return selectedActivity.type.replace(/_/g, ' ');
    return 'English Learning';
  }, [view, selectedUnit, selectedActivity]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-yellow-100 font-sans text-brand-text p-4 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-4 mb-8 flex justify-between items-center border-b-4 border-brand-primary">
          <div className="flex items-center space-x-4">
            {view !== 'unit_selection' && (
              <button
                onClick={handleGoBack}
                className="bg-brand-secondary text-white p-2 rounded-full hover:bg-yellow-500 transition-colors transform hover:scale-110"
                aria-label="Go back"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-primary capitalize">{headerTitle}</h1>
          </div>
          <div className="flex items-center space-x-2">
            <StarIcon className="w-8 h-8 text-yellow-400" />
            <span className="text-xl font-bold text-brand-secondary">125 XP</span>
          </div>
        </header>

        <main>
          {view === 'unit_selection' && <UnitSelector units={curriculumUnits} onSelectUnit={handleSelectUnit} />}
          {view === 'unit_view' && selectedUnit && (
            <UnitView unit={selectedUnit} onStartActivity={handleStartActivity} />
          )}
          {view === 'activity_view' && selectedActivity && selectedUnit && (
            <ActivityHost activity={selectedActivity} unit={selectedUnit} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
