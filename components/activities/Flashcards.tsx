
import React, { useState, useMemo } from 'react';
import { Unit, Activity } from '../../types';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { SpeakerIcon } from '../icons/SpeakerIcon';

interface FlashcardsProps {
  unit: Unit;
  activity: Activity;
}

const Flashcards: React.FC<FlashcardsProps> = ({ unit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const { speak, speaking } = useSpeechSynthesis();

  const vocabulary = useMemo(() => unit.vocabulary, [unit.vocabulary]);
  const currentWord = vocabulary[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % vocabulary.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + vocabulary.length) % vocabulary.length);
  };

  const handleSpeak = (word: string) => {
    if (!speaking) {
      speak(word);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-md h-72 perspective-1000">
        <div
          className={`relative w-full h-full transform-style-3d transition-transform duration-700 ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 border-4 border-blue-200">
            <img 
              src={`https://picsum.photos/seed/${currentWord}/400/200`} 
              alt={currentWord} 
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <p className="text-gray-500 text-sm">Tap card to see word</p>
          </div>
          {/* Back of card */}
          <div className="absolute w-full h-full backface-hidden bg-blue-100 rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 border-4 border-blue-200 rotate-y-180">
            <h2 className="text-5xl font-bold capitalize text-brand-primary">{currentWord}</h2>
            <button
              onClick={(e) => { e.stopPropagation(); handleSpeak(currentWord); }}
              className={`mt-4 p-3 rounded-full transition-colors ${speaking ? 'bg-brand-primary text-white animate-pulse' : 'bg-brand-light text-brand-primary hover:bg-blue-200'}`}
            >
              <SpeakerIcon className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-lg font-semibold text-gray-700">
        Card {currentIndex + 1} of {vocabulary.length}
      </div>

      <div className="flex justify-between w-full max-w-md mt-4">
        <button
          onClick={handlePrev}
          className="px-8 py-4 bg-brand-secondary text-white font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition-colors transform hover:-translate-x-1"
        >
          Prev
        </button>
        <button
          onClick={handleNext}
          className="px-8 py-4 bg-brand-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-colors transform hover:translate-x-1"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
