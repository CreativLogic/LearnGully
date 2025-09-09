
import React, { useState } from 'react';
import type { Lesson } from '../types';
import Quiz from './Quiz';
import FlashcardModal from './FlashcardModal';
import { BrainIcon, SparklesIcon, CheckCircleIcon } from './icons';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: () => void;
  onSimplify: (lessonId: number) => void;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, onComplete, onSimplify }) => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showFlashcards, setShowFlashcards] = useState(false);

  const handleQuizComplete = (passed: boolean) => {
    if (passed) {
      onComplete();
      setShowQuiz(false);
    }
  };
  
  const parseMarkdown = (text: string) => {
      let html = text
          .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-slate-100 mt-6 mb-4">$1</h1>')
          .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-slate-200 mt-5 mb-3">$1</h2>')
          .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold text-slate-300 mt-4 mb-2">$1</h3>')
          .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*)\*/g, '<em>$1</em>')
          .replace(/\n/g, '<br />');
      return { __html: html };
  };

  if (showQuiz) {
    return <Quiz questions={lesson.quiz} onComplete={handleQuizComplete} lessonTitle={lesson.title} />;
  }

  return (
    <>
      <div className="bg-slate-800/50 rounded-lg p-6 md:p-8 h-full overflow-y-auto border border-slate-700/50">
        <div className="prose prose-invert max-w-none prose-h1:text-slate-100 prose-h2:text-slate-200 prose-p:text-slate-300 prose-strong:text-slate-100 prose-em:text-indigo-300 prose-a:text-indigo-400">
          <div dangerouslySetInnerHTML={parseMarkdown(lesson.content)} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-4">
        <button
          onClick={() => onSimplify(lesson.id)}
          disabled={lesson.simplifiedUsed}
          className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          <SparklesIcon className="w-5 h-5"/>
          Simplify Lesson {lesson.simplifiedUsed && "(Used)"}
        </button>
        <button
          onClick={() => setShowFlashcards(true)}
          className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-4 py-2 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 transition-colors duration-300"
        >
          <BrainIcon className="w-5 h-5" />
          Review Flashcards
        </button>
        {!lesson.isCompleted && (
          <button
            onClick={() => setShowQuiz(true)}
            className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
          >
            <CheckCircleIcon className="w-5 h-5" />
            Take Quiz
          </button>
        )}
      </div>
      {showFlashcards && (
        <FlashcardModal
          flashcards={lesson.flashcards}
          onClose={() => setShowFlashcards(false)}
        />
      )}
    </>
  );
};

export default LessonView;
