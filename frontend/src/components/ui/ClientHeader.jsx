import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';

export default function ClientHeader({ isSaving, savedAt }) {
  const clientName = useDiscoveryStore((s) => s.client.name);
  const sessionDate = useDiscoveryStore((s) => s.client.sessionDate);

  const formatSavedAt = (iso) => {
    if (!iso) return null;
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return null;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-indigo-600">ALAIDE LLC</span>
      </div>
      <div className="text-gray-700 font-medium text-sm truncate max-w-xs">
        {clientName || 'New Session'}
      </div>
      <div className="flex items-center gap-3 text-xs text-gray-400">
        {sessionDate && <span>{sessionDate}</span>}
        {isSaving ? (
          <span className="text-indigo-500 font-medium">Saving...</span>
        ) : savedAt ? (
          <span className="text-green-600">Saved {formatSavedAt(savedAt)}</span>
        ) : null}
      </div>
    </header>
  );
}
