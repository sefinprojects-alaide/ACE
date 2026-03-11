import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useDiscoveryStore from '../store/discoveryStore';
import { generatePDF } from '../api/client';
import GenerationScreen from '../components/output/GenerationScreen';
import DownloadPanel from '../components/output/DownloadPanel';
import FlowchartViewer from '../components/flowchart/FlowchartViewer';
import Button from '../components/ui/Button';

export default function Output() {
    const sessionId = useDiscoveryStore((s) => s.sessionId);
    const client = useDiscoveryStore((s) => s.client);
    const departments = useDiscoveryStore((s) => s.departments);
    const getFullState = useDiscoveryStore((s) => s.getFullState);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pdfBlob, setPdfBlob] = useState(null);
    const [activeFlowTab, setActiveFlowTab] = useState(0);

    const allProcesses = useMemo(() => {
        const result = [];
        (departments || []).forEach((dept) => {
            (dept.processes || []).forEach((proc) => {
                result.push({
                    departmentName: dept.name,
                    process: proc,
                });
            });
        });
        return result;
    }, [departments]);

    const fetchAll = async () => {
        setLoading(true);
        setError(null);

        try {
            const sessionData = getFullState();
            const pdf = await generatePDF(sessionId, sessionData);
            setPdfBlob(pdf);
        } catch (err) {
            console.error('Generation failed:', err);
            setError(
                err?.response?.data?.detail ||
                err?.message ||
                'Failed to generate report. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
    }, [sessionId]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                >
                    ← Back to Sessions
                </Link>
                <span className="text-xl font-bold text-indigo-600 tracking-tight">
                    ALAIDE LLC
                </span>
                <div className="w-32"></div>
            </header>

            <div className="max-w-4xl mx-auto px-4 py-10">
                {loading && <GenerationScreen />}

                {error && !loading && (
                    <div className="text-center py-10">
                        <div className="inline-block bg-red-50 border border-red-200 text-red-700 rounded-xl px-8 py-6">
                            <p className="text-sm font-medium mb-3">{error}</p>
                            <Button variant="danger" size="sm" onClick={fetchAll}>
                                Retry
                            </Button>
                        </div>
                    </div>
                )}

                {!loading && !error && (
                    <div className="space-y-10">
                        {/* Download Section */}
                        <DownloadPanel
                            pdfBlob={pdfBlob}
                            clientName={client.name}
                            sessionDate={client.sessionDate}
                        />

                        {/* Flowcharts Section */}
                        {allProcesses.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Process Flowcharts
                                </h3>

                                {/* Tabs */}
                                <div className="flex gap-1 mb-4 overflow-x-auto border-b border-gray-200">
                                    {allProcesses.map((item, idx) => (
                                        <button
                                            key={item.process.id}
                                            onClick={() => setActiveFlowTab(idx)}
                                            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${idx === activeFlowTab
                                                    ? 'border-indigo-600 text-indigo-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {item.departmentName || 'Dept'} →{' '}
                                            {item.process.name || 'Process'}
                                        </button>
                                    ))}
                                </div>

                                {/* Active flowchart */}
                                {allProcesses[activeFlowTab] && (
                                    <FlowchartViewer
                                        process={allProcesses[activeFlowTab].process}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
