
import React from 'react';
import { DownloadIcon } from './icons';

interface NotesProps {
  note: string;
  onNoteChange: (newNote: string) => void;
  lessonTitle: string;
}

const Notes: React.FC<NotesProps> = ({ note, onNoteChange, lessonTitle }) => {
  const handleExport = (format: 'txt' | 'gdoc') => {
    if (format === 'gdoc') {
      // This is a placeholder for a more complex GDoc integration
      alert("Google Doc export is a premium feature. Exporting as .txt instead.");
    }
    const blob = new Blob([`Notes for: ${lessonTitle}\n\n---\n\n${note}`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lessonTitle.replace(/ /g, '_')}_notes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 h-full flex flex-col border border-slate-700/50">
      <h3 className="text-lg font-bold mb-4 px-2 text-slate-200">My Notes</h3>
      <textarea
        value={note}
        onChange={(e) => onNoteChange(e.target.value)}
        placeholder="Jot down your thoughts, questions, and key takeaways here..."
        className="w-full flex-grow bg-slate-900/70 rounded-md p-3 text-slate-300 border border-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
      />
      <div className="mt-4 flex gap-2">
        <button 
          onClick={() => handleExport('txt')}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 font-semibold rounded-lg shadow-md hover:bg-slate-600 transition-colors duration-300"
        >
          <DownloadIcon className="w-5 h-5"/>
          Export (.txt)
        </button>
        <button 
          onClick={() => handleExport('gdoc')}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 font-semibold rounded-lg shadow-md hover:bg-slate-600 transition-colors duration-300 disabled:opacity-50"
        >
          <DownloadIcon className="w-5 h-5"/>
          Export (Doc)
        </button>
      </div>
    </div>
  );
};

export default Notes;
