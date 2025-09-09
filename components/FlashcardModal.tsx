
import React, { useState } from 'react';
import type { Flashcard } from '../types';
import { LeftArrowIcon, RightArrowIcon, CloseIcon } from './icons';

interface FlashcardModalProps {
  flashcards: Flashcard[];
  onClose: () => void;
}

const FlashcardModal: React.FC<FlashcardModalProps> = ({ flashcards, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((prev) => (prev + 1) % flashcards.length), 150);
  };
  
  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length), 150);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg relative p-6">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-200">
          <CloseIcon className="w-6 h-6"/>
        </button>
        <h3 className="text-xl font-bold text-center mb-4 text-slate-200">Flashcards</h3>

        <div className="h-64 [perspective:1000px] mb-4">
            <div 
                className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div className="absolute w-full h-full bg-slate-700 rounded-lg flex items-center justify-center p-6 text-center [backface-visibility:hidden]">
                    <p className="text-xl font-semibold text-slate-100">{flashcards[currentIndex].front}</p>
                </div>
                <div className="absolute w-full h-full bg-indigo-600 rounded-lg flex items-center justify-center p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <p className="text-lg text-white">{flashcards[currentIndex].back}</p>
                </div>
            </div>
        </div>
        
        <p className="text-center text-slate-400 text-sm mb-6">Click card to flip</p>

        <div className="flex items-center justify-between">
          <button onClick={handlePrev} className="p-3 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors">
            <LeftArrowIcon className="w-6 h-6"/>
          </button>
          <span className="font-semibold">{currentIndex + 1} / {flashcards.length}</span>
          <button onClick={handleNext} className="p-3 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors">
            <RightArrowIcon className="w-6 h-6"/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashcardModal;
