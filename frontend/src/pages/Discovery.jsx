import React from 'react';
import WizardShell from '../components/wizard/WizardShell';
import useAutoSave from '../hooks/useAutoSave';
import useSessionLoader from '../hooks/useSessionLoader';
import Button from '../components/ui/Button';

export default function Discovery() {
  const { isSaving, savedAt } = useAutoSave();
  const { showResumeBanner, sessionData, onResume, onDiscard } =
    useSessionLoader();

  return (
    <div>
      {showResumeBanner && sessionData && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-indigo-600 text-white px-6 py-3 flex items-center justify-between shadow-lg">
          <span className="text-sm">
            You have an unfinished session for{' '}
            <strong>{sessionData.client?.name || 'a client'}</strong>. Resume it?
          </span>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="!text-white hover:!text-indigo-200"
              onClick={onDiscard}
            >
              Start Fresh
            </Button>
            <button
              type="button"
              onClick={onResume}
              className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors"
            >
              Resume
            </button>
          </div>
        </div>
      )}
      <WizardShell isSaving={isSaving} savedAt={savedAt} />
    </div>
  );
}
