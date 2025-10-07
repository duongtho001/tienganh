
import React from 'react';
import { Activity, Unit } from '../types';
import Flashcards from './activities/Flashcards';
import MatchingGame from './activities/MatchingGame';
import SpeakingPractice from './activities/SpeakingPractice';
import DragDropDialog from './activities/DragDropDialog';

interface ActivityHostProps {
  activity: Activity;
  unit: Unit;
}

const ActivityHost: React.FC<ActivityHostProps> = ({ activity, unit }) => {
  const renderActivity = () => {
    switch (activity.type) {
      case 'flashcards':
        return <Flashcards unit={unit} activity={activity} />;
      case 'matching':
        return <MatchingGame activity={activity} />;
      case 'speaking_stt':
        return <SpeakingPractice activity={activity} />;
      case 'drag_drop_dialog':
        return <DragDropDialog activity={activity} />;
      default:
        return (
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-brand-danger">Activity not implemented!</h3>
            <p className="mt-2 text-gray-600">The activity type "{activity.type}" is not yet available.</p>
          </div>
        );
    }
  };

  return <div className="w-full max-w-3xl mx-auto">{renderActivity()}</div>;
};

export default ActivityHost;
