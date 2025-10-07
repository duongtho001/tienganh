
import React, { useState, useEffect } from 'react';
import { Activity } from '../../types';

interface MatchingGameProps {
  activity: Activity;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const MatchingGame: React.FC<MatchingGameProps> = ({ activity }) => {
  const [items, setItems] = useState({ words: [] as string[], pictures: [] as string[] });
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedPic, setSelectedPic] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    const pairs = activity.pairs || [];
    setItems({
      words: shuffleArray(pairs.map(p => p[0])),
      pictures: shuffleArray(pairs.map(p => p[1]))
    });
    setMatchedPairs([]);
    setSelectedWord(null);
    setSelectedPic(null);
  }, [activity]);

  useEffect(() => {
    if (selectedWord && selectedPic) {
      const originalPair = activity.pairs?.find(p => p[0] === selectedWord);
      if (originalPair && originalPair[1] === selectedPic) {
        setFeedback('correct');
        setTimeout(() => {
          setMatchedPairs(prev => [...prev, selectedWord]);
          resetSelection();
        }, 500);
      } else {
        setFeedback('incorrect');
        setTimeout(() => {
          resetSelection();
        }, 800);
      }
    }
  }, [selectedWord, selectedPic, activity.pairs]);
  
  const resetSelection = () => {
    setSelectedWord(null);
    setSelectedPic(null);
    setFeedback(null);
  };

  const handleWordClick = (word: string) => {
    if (matchedPairs.includes(word) || selectedWord === word) return;
    setSelectedWord(word);
  };
  
  const handlePicClick = (pic: string) => {
    if (matchedPairs.some(w => activity.pairs?.find(p => p[0] === w)?.[1] === pic) || selectedPic === pic) return;
    setSelectedPic(pic);
  };

  const isComplete = matchedPairs.length === (activity.pairs?.length || 0);

  if (isComplete) {
    return (
      <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-7xl mb-4">🎉</div>
        <h2 className="text-4xl font-bold text-brand-success">You did it!</h2>
        <p className="text-xl mt-2">Great matching!</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl">
      <h3 className="text-2xl font-bold text-center mb-6">Match the Word to the Picture!</h3>
      <div className="grid grid-cols-2 gap-6">
        {/* Words Column */}
        <div className="space-y-4">
          {items.words.map(word => {
            const isMatched = matchedPairs.includes(word);
            const isSelected = selectedWord === word;
            return (
              <button
                key={word}
                onClick={() => handleWordClick(word)}
                disabled={isMatched}
                className={`w-full p-4 text-xl font-bold rounded-lg border-4 transition-all duration-200
                  ${isMatched ? 'bg-green-100 border-green-300 text-gray-400' : ''}
                  ${isSelected ? 'bg-blue-200 border-blue-400 ring-4 ring-blue-300' : 'bg-blue-50 border-blue-200 hover:bg-blue-100'}
                  ${feedback === 'incorrect' && isSelected ? 'bg-red-200 border-red-400 animate-shake' : ''}
                  ${feedback === 'correct' && isSelected ? 'bg-green-200 border-green-400' : ''}
                `}
              >
                {word}
              </button>
            );
          })}
        </div>
        {/* Pictures Column */}
        <div className="space-y-4">
          {items.pictures.map(pic => {
             const originalWord = activity.pairs?.find(p => p[1] === pic)?.[0] || '';
             const isMatched = matchedPairs.includes(originalWord);
             const isSelected = selectedPic === pic;
            return (
              <button
                key={pic}
                onClick={() => handlePicClick(pic)}
                disabled={isMatched}
                className={`w-full p-4 text-4xl rounded-lg border-4 flex items-center justify-center transition-all duration-200
                  ${isMatched ? 'bg-green-100 border-green-300 opacity-50' : ''}
                  ${isSelected ? 'bg-yellow-200 border-yellow-400 ring-4 ring-yellow-300' : 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100'}
                  ${feedback === 'incorrect' && isSelected ? 'bg-red-200 border-red-400 animate-shake' : ''}
                  ${feedback === 'correct' && isSelected ? 'bg-green-200 border-green-400' : ''}
                `}
              >
                {pic}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MatchingGame;
