import React, { useState, useCallback } from 'react';
import type { Lesson, LearningLevel } from './types';
import { AppState } from './types';
import FileUploadScreen from './components/FileUploadScreen';
import Loader from './components/Loader';
import LessonView from './components/LessonView';
import Sidebar from './components/Sidebar';
import Notes from './components/Notes';
import { generateLessonsFromPdfs, simplifyLessonContent } from './services/geminiService';
import { LogoIcon, ErrorIcon } from './components/icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLessons = useCallback(async (files: File[], level: LearningLevel, combine: boolean) => {
    setAppState(AppState.GENERATING);
    setError(null);
    try {
      const generatedLessons = await generateLessonsFromPdfs(files, level, combine);
      setLessons(generatedLessons.map((lesson, index) => ({
        ...lesson,
        id: index,
        originalContent: lesson.content,
        isCompleted: false,
        isUnlocked: index === 0,
        simplifiedUsed: false,
      })));
      setCurrentLessonIndex(0);
      setNotes({});
      setAppState(AppState.LESSONS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during lesson generation.');
      setAppState(AppState.ERROR);
    }
  }, []);

  const handleNoteChange = (lessonId: number, newNote: string) => {
    setNotes(prev => ({ ...prev, [lessonId]: newNote }));
  };

  const handleLessonComplete = () => {
    setLessons(prev => {
      const newLessons = [...prev];
      newLessons[currentLessonIndex].isCompleted = true;
      if (currentLessonIndex + 1 < newLessons.length) {
        newLessons[currentLessonIndex + 1].isUnlocked = true;
      }
      return newLessons;
    });
  };

  const handleSimplify = async (lessonId: number) => {
    const lessonToSimplify = lessons.find(l => l.id === lessonId);
    if (!lessonToSimplify || lessonToSimplify.simplifiedUsed) return;
    
    // Optimistic UI update
    const originalContent = lessonToSimplify.content;
    setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, simplifiedUsed: true, content: "Simplifying..." } : l));

    try {
        const simplifiedContent = await simplifyLessonContent(lessonToSimplify.originalContent);
        setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, content: simplifiedContent } : l));
    } catch (err) {
        console.error("Simplification failed:", err);
        // Revert on failure
        setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, content: originalContent, simplifiedUsed: false } : l));
        alert("Sorry, we couldn't simplify the lesson at this time.");
    }
  };
  
  const handleStartOver = () => {
    setAppState(AppState.UPLOAD);
    setLessons([]);
    setCurrentLessonIndex(0);
    setNotes({});
    setError(null);
  }

  const renderContent = () => {
    switch (appState) {
      case AppState.UPLOAD:
        return <FileUploadScreen onGenerate={handleGenerateLessons} />;
      case AppState.GENERATING:
        return <Loader text="Generating your personalized learning path..." />;
      case AppState.ERROR:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <ErrorIcon className="w-24 h-24 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-red-400 mb-2">Generation Failed</h2>
            <p className="text-slate-400 max-w-md mb-6">{error}</p>
            <button
              onClick={handleStartOver}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-300"
            >
              Try Again
            </button>
          </div>
        );
      case AppState.LESSONS:
        if (lessons.length === 0) return null;
        const currentLesson = lessons[currentLessonIndex];
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full p-4 md:p-6">
            <div className="lg:col-span-3 h-full">
              <Sidebar
                lessons={lessons}
                currentLessonIndex={currentLessonIndex}
                onSelectLesson={setCurrentLessonIndex}
                onStartOver={handleStartOver}
              />
            </div>
            <div className="lg:col-span-6 h-full overflow-y-auto">
              <LessonView
                key={currentLesson.id}
                lesson={currentLesson}
                onComplete={handleLessonComplete}
                onSimplify={handleSimplify}
              />
            </div>
            <div className="lg:col-span-3 h-full">
              <Notes
                note={notes[currentLesson.id] || ''}
                onNoteChange={(newNote) => handleNoteChange(currentLesson.id, newNote)}
                lessonTitle={currentLesson.title}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <header className="p-4 border-b border-slate-700/50 flex items-center space-x-3">
        <LogoIcon className="w-8 h-8 text-indigo-400"/>
        <h1 className="text-xl font-bold text-slate-100">LearnGully</h1>
      </header>
      <main className="flex-grow">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;