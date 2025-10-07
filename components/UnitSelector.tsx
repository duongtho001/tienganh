
import React from 'react';
import { Unit } from '../types';
import { StarIcon } from './icons/StarIcon';

interface UnitSelectorProps {
  units: Unit[];
  onSelectUnit: (unit: Unit) => void;
}

const unitColors = [
  'from-blue-400 to-blue-600',
  'from-green-400 to-green-600',
  'from-purple-400 to-purple-600',
  'from-red-400 to-red-600',
  'from-yellow-400 to-yellow-600',
  'from-pink-400 to-pink-600',
];

const UnitSelector: React.FC<UnitSelectorProps> = ({ units, onSelectUnit }) => {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-3xl font-bold text-center mb-8 text-brand-text">Choose a Unit to Start!</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {units.map((unit, index) => (
          <button
            key={unit.id}
            onClick={() => onSelectUnit(unit)}
            className={`group relative text-white font-bold p-6 rounded-2xl shadow-xl transform hover:-translate-y-2 transition-transform duration-300 bg-gradient-to-br ${unitColors[index % unitColors.length]}`}
          >
            <div className="absolute top-4 right-4 bg-white/30 rounded-full px-3 py-1 text-sm">
              Unit {unit.id.substring(1)}
            </div>
            <div className="text-left">
              <h3 className="text-3xl mb-2">{unit.title}</h3>
              <p className="font-normal text-sm opacity-90">{unit.goals.join(', ')}</p>
            </div>
            <div className="flex items-center justify-between mt-6">
              <div className="bg-white/30 rounded-full px-4 py-1 text-sm">Start Learning</div>
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                   <StarIcon key={i} className={`w-5 h-5 ${i < 3 ? 'text-yellow-300' : 'text-white/50'}`} />
                ))}
              </div>
            </div>
            <div className="absolute bottom-2 right-2 text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-300 transform group-hover:rotate-12">
              {index === 0 ? '👋' : index === 1 ? '🔢' : '👨‍👩‍👧‍👦'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UnitSelector;
