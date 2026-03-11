import React from 'react';

export default function ProgressBar({ currentStep, totalSteps, stepNames = [] }) {
  return (
    <div className="py-4 px-6">
      {/* Mobile view */}
      <div className="md:hidden text-center text-sm text-gray-600 font-medium">
        Step {currentStep + 1} of {totalSteps} &mdash;{' '}
        {stepNames[currentStep] || ''}
      </div>

      {/* Desktop view */}
      <div className="hidden md:flex items-center justify-between">
        {stepNames.map((name, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
                  i < currentStep
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : i === currentStep
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {i < currentStep ? (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`mt-1 text-xs whitespace-nowrap ${
                  i <= currentStep
                    ? 'text-indigo-600 font-semibold'
                    : 'text-gray-400'
                }`}
              >
                {name}
              </span>
            </div>
            {i < stepNames.length - 1 && (
              <div
                className={`h-0.5 w-8 lg:w-16 mx-1 ${
                  i < currentStep ? 'bg-indigo-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
