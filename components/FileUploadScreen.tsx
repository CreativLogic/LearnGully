import React, { useState, useCallback } from 'react';
import type { LearningLevel } from '../types';
import { LEARNING_LEVELS } from '../constants';
import { UploadIcon, FileIcon } from './icons';

interface FileUploadScreenProps {
  onGenerate: (files: File[], level: LearningLevel, combine: boolean) => void;
}

const FileUploadScreen: React.FC<FileUploadScreenProps> = ({ onGenerate }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [level, setLevel] = useState<LearningLevel>(LEARNING_LEVELS[3]); // Default to 10th Grade
  const [combine, setCombine] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles(Array.from(event.target.files));
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };


  const handleSubmit = () => {
    if (files.length > 0) {
      onGenerate(files, level, combine);
    }
  };

  const removeFile = (fileName: string) => {
    setFiles(files.filter(file => file.name !== fileName));
  };
  
  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <div className="w-full max-w-2xl bg-slate-800/50 rounded-2xl shadow-lg p-8 border border-slate-700">
        <h2 className="text-3xl font-bold text-center text-slate-100 mb-2">LearnGully</h2>
        <p className="text-center text-slate-400 mb-8">Explore a new way of learning.</p>

        <div 
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-10 text-center transition-colors duration-300 ${isDragging ? 'border-indigo-500 bg-slate-700/50' : 'border-slate-600 hover:border-indigo-500'}`}
        >
          <input
            id="file-upload"
            type="file"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center">
            <UploadIcon className="w-12 h-12 text-slate-500 mb-4" />
            <p className="text-slate-300 font-semibold">
              <span className="text-indigo-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-slate-500">PDF documents only</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-700 text-yellow-300 text-sm rounded-lg">
          <strong>Note:</strong> This is a demo. We don't process the content of your PDFs. Lessons are generated based on the document titles to simulate the experience.
        </div>

        {files.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-slate-300 mb-2">Uploaded Files:</h3>
            <ul className="space-y-2">
              {files.map(file => (
                <li key={file.name} className="flex items-center justify-between bg-slate-700/50 p-3 rounded-md">
                  <div className="flex items-center space-x-3">
                    <FileIcon className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-medium">{file.name}</span>
                  </div>
                  <button onClick={() => removeFile(file.name)} className="text-slate-500 hover:text-red-400">&times;</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-slate-400 mb-2">Learning Level</label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value as LearningLevel)}
              className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {LEARNING_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          {files.length > 1 && (
            <div className="flex items-center justify-center bg-slate-700/50 p-3 rounded-md">
              <input 
                id="combine"
                type="checkbox"
                checked={combine}
                onChange={(e) => setCombine(e.target.checked)}
                className="h-4 w-4 rounded border-slate-500 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="combine" className="ml-3 block text-sm font-medium text-slate-300">
                Combine into one lesson plan
              </label>
            </div>
          )}
        </div>

        <div className="mt-8">
          <button
            onClick={handleSubmit}
            disabled={files.length === 0}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Generate Lessons
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileUploadScreen;