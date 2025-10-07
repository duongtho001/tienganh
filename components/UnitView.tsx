
import React from 'react';
import { Unit, Activity } from '../types';
import { StarIcon } from './icons/StarIcon';

interface UnitViewProps {
  unit: Unit;
  onStartActivity: (activity: Activity) => void;
}

const activityIcons: { [key: string]: string } = {
  flashcards: '🗂️',
  drag_drop_dialog: '💬',
  speaking_stt: '🎤',
  listening_mcq: '🎧',
  matching: '🧩',
  role_play: '🎭',
};

const UnitView: React.FC<UnitViewProps> = ({ unit, onStartActivity }) => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Learning Goals</h2>
        <ul className="list-none space-y-2">
          {unit.goals.map((goal, index) => (
            <li key={index} className="flex items-center bg-white p-3 rounded-lg shadow-sm">
              <StarIcon className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Activities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {unit.activities.map((activity, index) => (
            <button
              key={index}
              onClick={() => onStartActivity(activity)}
              className="bg-white p-6 rounded-2xl shadow-lg text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300 group border-b-4 border-brand-secondary hover:border-brand-primary"
            >
              <div className="text-6xl mb-4 transition-transform duration-300 group-hover:animate-bounceIn">
                {activityIcons[activity.type] || '🚀'}
              </div>
              <h3 className="text-xl font-bold text-brand-text capitalize">
                {activity.type.replace(/_/g, ' ')}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnitView;
