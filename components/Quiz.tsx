
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import { CheckCircleIcon, XCircleIcon } from './icons';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (passed: boolean) => void;
  lessonTitle: string;
}

const PASSING_SCORE = 0.75;

const Quiz: React.FC<QuizProps> = ({ questions, onComplete, lessonTitle }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  
  const score = Object.keys(selectedAnswers).reduce((acc, indexStr) => {
      const index = parseInt(indexStr, 10);
      return questions[index].correctAnswer === selectedAnswers[index] ? acc + 1 : acc;
  }, 0);
  
  const passed = score / questions.length >= PASSING_SCORE;

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (isFinished) {
    return (
      <div className="bg-slate-800/50 rounded-lg p-8 flex flex-col items-center justify-center h-full border border-slate-700/50">
        {passed ? (
          <CheckCircleIcon className="w-20 h-20 text-green-500 mb-4" />
        ) : (
          <XCircleIcon className="w-20 h-20 text-red-500 mb-4" />
        )}
        <h2 className="text-3xl font-bold mb-2">{passed ? 'Congratulations!' : 'Almost There!'}</h2>
        <p className="text-slate-400 mb-4">You scored {score} out of {questions.length}.</p>
        <p className="text-center max-w-sm mb-6">
          {passed ? 'You have successfully passed the quiz and unlocked the next lesson.' : `You need to score at least ${PASSING_SCORE * 100}% to pass. Please review the lesson and try again.`}
        </p>
        <button 
          // Fix: An expression of type 'void' cannot be tested for truthiness.
          // Replaced incorrect chaining with a proper callback to reset quiz state on failure.
          onClick={() => {
            if (passed) {
              onComplete(true);
            } else {
              setIsFinished(false);
              setCurrentQuestionIndex(0);
              setSelectedAnswers({});
            }
          }}
          className={`px-8 py-3 font-bold rounded-lg shadow-lg transition-colors duration-300 ${passed ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-yellow-500 text-slate-900 hover:bg-yellow-600'}`}
        >
          {passed ? 'Continue' : 'Try Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-lg p-6 md:p-8 h-full flex flex-col border border-slate-700/50">
      <div className="mb-6">
        <p className="text-indigo-400 font-semibold text-sm">Quiz for: {lessonTitle}</p>
        <h2 className="text-2xl font-bold mt-1 text-slate-100">Question {currentQuestionIndex + 1}/{questions.length}</h2>
      </div>
      <div className="flex-grow">
        <p className="text-lg text-slate-300 mb-8">{currentQuestion.question}</p>
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedAnswers[currentQuestionIndex] === option
                  ? 'bg-indigo-500/30 border-indigo-500 scale-105'
                  : 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 hover:border-slate-500'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <button
          onClick={handleNext}
          disabled={!selectedAnswers[currentQuestionIndex]}
          className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
