
import React from 'react';
import { LogoIcon } from './icons';

interface LoaderProps {
    text: string;
}

const Loader: React.FC<LoaderProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <LogoIcon className="w-16 h-16 text-indigo-500 animate-pulse mb-6"/>
      <div className="text-xl font-semibold text-slate-300">{text}</div>
    </div>
  );
};

export default Loader;
