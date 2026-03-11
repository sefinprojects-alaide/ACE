import React from 'react';

export default function GenerationScreen() {
    return (
        <div className="flex flex-col items-center justify-center py-20">
            <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Generating your report...
            </h2>
            <p className="text-sm text-gray-400">
                This may take a few moments. Please wait.
            </p>
        </div>
    );
}
