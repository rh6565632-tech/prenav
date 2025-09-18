import React from 'react';
import type { AnalysisResult, TrendDataPoint } from '../types';
import Loader from './Loader';
import EmotionMeter from './EmotionMeter';
import TrendChart from './TrendChart';
import TherapyFinder from './TherapyFinder';
import { BrainCircuitIcon } from './icons';

interface AnalysisDashboardProps {
  analysisResult: AnalysisResult | null;
  trendData: TrendDataPoint[];
  isLoading: boolean;
  error: string | null;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ analysisResult, trendData, isLoading, error }) => {
  if (isLoading) {
    return <Loader message="Analyzing your thoughts..." />;
  }
  
  if (error) {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-red-900/20 border border-red-500 rounded-lg text-red-300">
            <h3 className="text-xl font-bold mb-2">Analysis Error</h3>
            <p>{error}</p>
        </div>
    );
  }

  if (!analysisResult) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-800/50 rounded-lg text-slate-400">
        <BrainCircuitIcon className="w-16 h-16 text-slate-600 mb-4" />
        <h3 className="text-xl font-semibold text-slate-200">Welcome to MindScribe AI</h3>
        <p className="mt-2 max-w-md">Enter text or use your voice to begin your mental wellness analysis. Your insights will appear here.</p>
      </div>
    );
  }

  const { primaryEmotion, emotionIntensity, triggerWords, isSarcastic, sarcasmReasoning, contextSummary } = analysisResult;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-slate-800/50 p-6 rounded-lg flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-slate-100 mb-2">Primary Emotion</h3>
            <p className="text-3xl font-bold text-sky-400">{primaryEmotion}</p>
            <EmotionMeter intensity={emotionIntensity} />
        </div>
        <div className="md:col-span-2 bg-slate-800/50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-slate-100 mb-2">Context Summary</h3>
          <p className="text-slate-300 italic">"{contextSummary}"</p>
          <div className="mt-4 border-t border-slate-700 pt-4">
             <h4 className="font-semibold text-slate-100">Sarcasm Detection</h4>
             <p className={`text-lg font-bold ${isSarcastic ? 'text-amber-400' : 'text-green-400'}`}>
                {isSarcastic ? 'Sarcasm Detected' : 'No Sarcasm Detected'}
             </p>
             {isSarcastic && <p className="text-sm text-slate-400 mt-1">{sarcasmReasoning}</p>}
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 p-6 rounded-lg">
         <h3 className="text-lg font-semibold text-slate-100 mb-3">Potential Trigger Words</h3>
         {triggerWords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
                {triggerWords.map((word, index) => (
                    <span key={index} className="bg-red-900/50 text-red-300 text-sm font-medium px-3 py-1 rounded-full">
                        {word}
                    </span>
                ))}
            </div>
         ) : <p className="text-slate-400 text-sm">No specific trigger words were identified.</p>}
      </div>
      
      <div className="bg-slate-800/50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-slate-100 mb-4">Emotion Intensity Trend</h3>
        <TrendChart data={trendData} />
      </div>

      <TherapyFinder />
    </div>
  );
};

export default AnalysisDashboard;
