import React, { useEffect } from 'react';

const typeStyles = {
  success: 'bg-green-50 border-green-300 text-green-800',
  error: 'bg-red-50 border-red-300 text-red-800',
  info: 'bg-indigo-50 border-indigo-300 text-indigo-800',
};

export default function Toast({ message, type = 'info', onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onDismiss) onDismiss();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <div
        className={`flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg ${typeStyles[type] || typeStyles.info}`}
      >
        <span className="text-sm font-medium">{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-2 text-current opacity-60 hover:opacity-100"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
