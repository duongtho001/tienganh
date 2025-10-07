
import React, { useState, useEffect } from 'react';
import { Activity } from '../../types';
import { scorePronunciation } from '../../services/geminiService';

type Status = 'idle' | 'recording' | 'processing' | 'result';

const SpeakingPractice: React.FC<{ activity: Activity }> = ({ activity }) => {
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<{ score: number, feedback: string } | null>(null);

  const handleRecord = async () => {
    if (status === 'idle' || status === 'result') {
      setStatus('recording');
      // Simulate recording for 3 seconds
      setTimeout(() => {
        setStatus('processing');
        // A dummy Blob for the mock service
        const dummyBlob = new Blob(['dummy audio'], { type: 'audio/webm' });
        scorePronunciation(activity.prompt || '', dummyBlob).then(res => {
          setResult(res);
          setStatus('result');
        });
      }, 3000);
    }
  };

  const getButtonText = () => {
    switch (status) {
      case 'idle':
      case 'result':
        return 'Tap to Speak';
      case 'recording':
        return 'Recording...';
      case 'processing':
        return 'Thinking...';
    }
  };

  const scoreColor = result && result.score > 80 ? 'text-brand-success' : result && result.score > 60 ? 'text-brand-secondary' : 'text-brand-danger';

  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl flex flex-col items-center text-center">
      <h3 className="text-xl font-bold mb-2">Pronunciation Practice</h3>
      <p className="text-gray-600 mb-6">Read the sentence below out loud.</p>

      <div className="bg-brand-light p-6 rounded-lg w-full mb-8">
        <p className="text-3xl font-bold text-brand-primary">"{activity.prompt || 'No prompt available.'}"</p>
      </div>

      <button
        onClick={handleRecord}
        disabled={status === 'recording' || status === 'processing'}
        className={`w-48 h-48 rounded-full flex flex-col items-center justify-center text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:scale-100
          ${status === 'recording' ? 'bg-red-500 animate-pulse' : 'bg-brand-primary'}
          ${status === 'processing' ? 'bg-purple-500' : ''}
        `}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-12 0H3a7.001 7.001 0 006 6.93V17H7a1 1 0 100 2h6a1 1 0 100-2h-2v-2.07z" clipRule="evenodd" />
        </svg>
        <span className="text-xl font-semibold">{getButtonText()}</span>
      </button>

      {status === 'result' && result && (
        <div className="mt-8 w-full bg-gray-50 p-6 rounded-lg animate-fadeIn">
            <h4 className="text-2xl font-bold mb-2">Your Score</h4>
            <p className={`text-7xl font-bold my-2 ${scoreColor}`}>{result.score}%</p>
            <p className="text-lg text-gray-700">{result.feedback}</p>
        </div>
      )}
    </div>
  );
};

export default SpeakingPractice;
