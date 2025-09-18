import React, { useState } from 'react';
import { findTherapists } from '../services/geminiService';
import type { TherapistInfo } from '../types';
import Loader from './Loader';

const TherapyFinder: React.FC = () => {
    const [location, setLocation] = useState('');
    const [therapists, setTherapists] = useState<TherapistInfo[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!location.trim()) {
            setError('Please enter a location.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setTherapists([]);
        try {
            const results = await findTherapists(location);
            setTherapists(results);
            if (results.length === 0) {
              setError("No resources found. Try a broader location like a city name.");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-slate-800/50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-100 mb-4">Find Local Support</h3>
            <p className="text-slate-400 mb-4 text-sm">
                Enter your city or zip code to find mental health professionals near you.
            </p>
            <form onSubmit={handleSearch} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., San Francisco, CA"
                    className="flex-grow bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-sky-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {error && <p className="text-red-400 text-sm">{error}</p>}
            {isLoading && <Loader message="Finding resources..." />}

            {therapists.length > 0 && (
                <div className="mt-4 space-y-3 max-h-60 overflow-y-auto pr-2">
                    {therapists.map((therapist, index) => (
                        <a
                            key={index}
                            href={therapist.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-slate-700/50 p-3 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <p className="font-semibold text-sky-400">{therapist.title}</p>
                            <p className="text-xs text-slate-400 truncate">{therapist.uri}</p>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TherapyFinder;
