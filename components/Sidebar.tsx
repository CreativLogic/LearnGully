
import React from 'react';
import type { Lesson } from '../types';
import { LockIcon, CheckCircleIcon, PlayIcon, ReloadIcon } from './icons';

interface SidebarProps {
  lessons: Lesson[];
  currentLessonIndex: number;
  onSelectLesson: (index: number) => void;
  onStartOver: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ lessons, currentLessonIndex, onSelectLesson, onStartOver }) => {
  const getLessonStatusIcon = (lesson: Lesson, index: number) => {
    if (lesson.isCompleted) {
      return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
    }
    if (index === currentLessonIndex) {
      return <PlayIcon className="w-5 h-5 text-indigo-400" />;
    }
    if (!lesson.isUnlocked) {
      return <LockIcon className="w-5 h-5 text-slate-500" />;
    }
    return <div className="w-5 h-5 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-slate-400"></div></div>;
  };
  
  return (
    <div className="bg-slate-800/50 rounded-lg p-4 h-full flex flex-col border border-slate-700/50">
      <h3 className="text-lg font-bold mb-4 px-2 text-slate-200">Your Lessons</h3>
      <ul className="space-y-1 flex-grow overflow-y-auto">
        {lessons.map((lesson, index) => {
          const isCurrent = index === currentLessonIndex;
          const isDisabled = !lesson.isUnlocked;
          return (
            <li key={lesson.id}>
              <button
                onClick={() => onSelectLesson(index)}
                disabled={isDisabled}
                className={`w-full text-left flex items-center space-x-3 p-3 rounded-md transition-colors duration-200 ${
                  isCurrent ? 'bg-indigo-500/20 text-indigo-300' 
                  : isDisabled ? 'text-slate-500 cursor-not-allowed' 
                  : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                {getLessonStatusIcon(lesson, index)}
                <span className="flex-1 truncate font-medium text-sm">{lesson.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 pt-4 border-t border-slate-700">
        <button 
          onClick={onStartOver}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 font-semibold rounded-lg shadow-md hover:bg-slate-600 transition-colors duration-300"
        >
          <ReloadIcon className="w-5 h-5" />
          Start Over
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
