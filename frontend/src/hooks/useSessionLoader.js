import { useState, useEffect } from 'react';
import useDiscoveryStore from '../store/discoveryStore';

export default function useSessionLoader() {
  const [showResumeBanner, setShowResumeBanner] = useState(false);
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    const savedId = localStorage.getItem('alaide_session_id');
    if (!savedId) return;

    const raw = localStorage.getItem(`alaide_session_${savedId}`);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.client) {
        setSessionData(parsed);
        setShowResumeBanner(true);
      }
    } catch {
      // corrupted data, ignore
    }
  }, []);

  const onResume = () => {
    if (!sessionData) return;
    const store = useDiscoveryStore.getState();
    store.setSessionId(sessionData.sessionId);
    store.setStep(sessionData.currentStep || 0);
    store.setStatus(sessionData.status || 'draft');
    store.setSavedAt(sessionData.savedAt || null);

    if (sessionData.client) {
      store.setClient(sessionData.client);
    }

    // Restore departments, techStack, globalPainPoints directly via set
    useDiscoveryStore.setState({
      departments: sessionData.departments || [],
      techStack: sessionData.techStack || [],
      globalPainPoints: sessionData.globalPainPoints || [],
    });

    setShowResumeBanner(false);
  };

  const onDiscard = () => {
    const savedId = localStorage.getItem('alaide_session_id');
    if (savedId) {
      localStorage.removeItem(`alaide_session_${savedId}`);
    }
    localStorage.removeItem('alaide_session_id');
    setShowResumeBanner(false);
    setSessionData(null);
  };

  return { showResumeBanner, sessionData, onResume, onDiscard };
}
