import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useDiscoveryStore from '../store/discoveryStore';
import { getAllSessions, deleteSession } from '../api/client';
import Button from '../components/ui/Button';

export default function Home() {
    const navigate = useNavigate();
    const resetStore = useDiscoveryStore((s) => s.resetStore);

    const {
        data: sessions,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['sessions'],
        queryFn: getAllSessions,
    });

    const handleNewSession = () => {
        resetStore();
        localStorage.removeItem('alaide_session_id');
        navigate('/discovery');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this session permanently?')) return;
        try {
            await deleteSession(id);
            refetch();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    const handleContinue = async (session) => {
        try {
            const store = useDiscoveryStore.getState();
            store.setSessionId(session.id);
            localStorage.setItem('alaide_session_id', session.id);

            const cached = localStorage.getItem(`alaide_session_${session.id}`);
            if (cached) {
                const parsed = JSON.parse(cached);
                if (parsed.client) store.setClient(parsed.client);
                store.setStep(parsed.currentStep || 0);
                store.setStatus(parsed.status || 'draft');
                useDiscoveryStore.setState({
                    departments: parsed.departments || [],
                    techStack: parsed.techStack || [],
                    globalPainPoints: parsed.globalPainPoints || [],
                });
            } else {
                const { getSession } = await import('../api/client');
                const detail = await getSession(session.id);
                if (detail.data) {
                    const parsed = JSON.parse(detail.data);
                    if (parsed.client) store.setClient(parsed.client);
                    store.setStep(parsed.currentStep || 0);
                    store.setStatus(parsed.status || 'draft');
                    useDiscoveryStore.setState({
                        departments: parsed.departments || [],
                        techStack: parsed.techStack || [],
                        globalPainPoints: parsed.globalPainPoints || [],
                    });
                }
            }

            if (session.status === 'complete') {
                navigate('/output');
            } else {
                navigate('/discovery');
            }
        } catch (err) {
            console.error('Failed to load session:', err);
            navigate('/discovery');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
            {/* Header */}
            <header className="px-6 py-4">
                <span className="text-xl font-bold text-indigo-400 tracking-tight">
                    ALAIDE LLC
                </span>
            </header>

            {/* Hero */}
            <div className="flex flex-col items-center justify-center px-4 pt-16 pb-12">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight text-center">
                    Discovery Studio
                </h1>
                <p className="text-lg text-indigo-300 mb-2 italic">
                    Intelligence crafted for you.
                </p>
                <p className="text-sm text-slate-400 mb-10 text-center max-w-md">
                    Guide structured client discovery sessions. Capture processes,
                    pain points, and tech stack — then generate professional reports.
                </p>
                <Button variant="primary" size="lg" onClick={handleNewSession}>
                    Start New Discovery Session
                </Button>
            </div>

            {/* Sessions List */}
            <div className="max-w-3xl mx-auto px-4 pb-20">
                <h2 className="text-lg font-semibold text-white mb-4">
                    Past Sessions
                </h2>

                {isLoading && (
                    <div className="text-center py-8 text-slate-400 text-sm">
                        Loading sessions...
                    </div>
                )}

                {error && (
                    <div className="text-center py-8">
                        <p className="text-red-400 text-sm mb-2">
                            Failed to load sessions. Is the backend running?
                        </p>
                        <Button variant="secondary" size="sm" onClick={() => refetch()}>
                            Retry
                        </Button>
                    </div>
                )}

                {!isLoading && !error && sessions && sessions.length === 0 && (
                    <div className="text-center py-12 text-slate-500 text-sm">
                        No sessions yet. Start your first discovery above.
                    </div>
                )}

                {!isLoading && !error && sessions && sessions.length > 0 && (
                    <div className="space-y-3">
                        {sessions.map((session) => (
                            <div
                                key={session.id}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4 flex items-center justify-between"
                            >
                                <div>
                                    <p className="text-white font-medium text-sm">
                                        {session.client_name || 'Untitled Session'}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-0.5">
                                        {new Date(session.updated_at).toLocaleDateString()} •{' '}
                                        <span
                                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${session.status === 'complete'
                                                    ? 'bg-green-500/20 text-green-400'
                                                    : 'bg-amber-500/20 text-amber-400'
                                                }`}
                                        >
                                            {session.status === 'complete' ? 'Complete' : 'Draft'}
                                        </span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => handleContinue(session)}
                                    >
                                        {session.status === 'complete' ? 'View' : 'Continue'}
                                    </Button>
                                    <button
                                        onClick={() => handleDelete(session.id)}
                                        className="text-slate-500 hover:text-red-400 transition-colors p-1"
                                        title="Delete session"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
