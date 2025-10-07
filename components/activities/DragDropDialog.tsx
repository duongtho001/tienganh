
import React, { useState, useEffect } from 'react';
import { Activity } from '../../types';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const DragDropDialog: React.FC<{ activity: Activity }> = ({ activity }) => {
  const correctOrder = activity.steps || [];
  const [shuffledParts, setShuffledParts] = useState<string[]>([]);
  const [droppedParts, setDroppedParts] = useState<(string | null)[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    setShuffledParts(shuffleArray(correctOrder));
    setDroppedParts(Array(correctOrder.length).fill(null));
    setIsCorrect(null);
  }, [activity, correctOrder]);
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, part: string) => {
    e.dataTransfer.setData('text/plain', part);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    const part = e.dataTransfer.getData('text/plain');
    
    // If part is already dropped, find its old position to clear it
    const oldIndex = droppedParts.indexOf(part);
    
    const newDroppedParts = [...droppedParts];
    if (oldIndex > -1) {
      newDroppedParts[oldIndex] = null;
    }
    newDroppedParts[index] = part;

    setDroppedParts(newDroppedParts);
    
    const newShuffledParts = shuffledParts.filter(p => p !== part);
    setShuffledParts(newShuffledParts);
    setIsCorrect(null);
  };

  const handleCheck = () => {
    const isOrderCorrect = droppedParts.every((part, index) => part === correctOrder[index]);
    setIsCorrect(isOrderCorrect);
  };

  const handleReset = () => {
    setShuffledParts(shuffleArray(correctOrder));
    setDroppedParts(Array(correctOrder.length).fill(null));
    setIsCorrect(null);
  }

  const allDropped = droppedParts.every(p => p !== null);

  if (isCorrect) {
     return (
      <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-7xl mb-4">👍</div>
        <h2 className="text-4xl font-bold text-brand-success">Correct!</h2>
        <p className="text-xl mt-2">Well done building the conversation!</p>
        <button onClick={handleReset} className="mt-6 px-6 py-3 bg-brand-primary text-white font-bold rounded-lg shadow-md hover:bg-blue-700">Play Again</button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl w-full">
      <h3 className="text-2xl font-bold text-center mb-4">Build the Dialog!</h3>
      <p className="text-center text-gray-600 mb-6">Drag the sentences from the bottom into the correct order.</p>

      {/* Drop Zones */}
      <div className="space-y-4 mb-8">
        {droppedParts.map((part, index) => (
          <div
            key={index}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className={`h-20 flex items-center justify-center p-4 rounded-lg border-2 border-dashed transition-colors
              ${part ? 'bg-blue-100 border-blue-400' : 'bg-gray-100 border-gray-300 hover:border-blue-400'}
            `}
          >
            {part ? <span className="text-lg font-semibold text-brand-text">{part}</span> : <span className="text-gray-400">Drop here</span>}
          </div>
        ))}
      </div>

      {/* Draggable Parts */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg justify-center">
        {shuffledParts.map((part) => (
          <div
            key={part}
            draggable
            onDragStart={(e) => handleDragStart(e, part)}
            className="p-3 bg-yellow-200 border-2 border-yellow-400 rounded-lg shadow cursor-grab active:cursor-grabbing"
          >
            <span className="font-semibold text-yellow-800">{part}</span>
          </div>
        ))}
      </div>
      
      {isCorrect === false && (
        <p className="text-center text-red-500 font-bold mt-4 animate-shake">Not quite right, try again!</p>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={handleCheck}
          disabled={!allDropped}
          className="px-8 py-4 bg-brand-success text-white text-xl font-bold rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Check My Answer
        </button>
      </div>
    </div>
  );
};

export default DragDropDialog;
