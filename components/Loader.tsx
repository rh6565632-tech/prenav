import React from 'react';
import { BrainCircuitIcon } from './icons';

const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-800/50 rounded-lg text-slate-300">
      <BrainCircuitIcon className="w-12 h-12 animate-pulse text-sky-400" />
      <p className="mt-4 text-lg font-medium">{message}</p>
      <p className="text-sm text-slate-400">Please wait a moment...</p>
    </div>
  );
};

export default Loader;
