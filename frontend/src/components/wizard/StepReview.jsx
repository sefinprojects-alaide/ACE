import React from 'react';
import { useNavigate } from 'react-router-dom';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { updateSession } from '../../api/client';

export default function StepReview() {
    const navigate = useNavigate();
    const store = useDiscoveryStore();
    const { client, departments, globalPainPoints, techStack, status, sessionId } = store;
    const setStep = useDiscoveryStore((s) => s.setStep);
    const setStatus = useDiscoveryStore((s) => s.setStatus);

    const handleGenerate = async () => {
        setStatus('complete');

        if (sessionId) {
            try {
                const dataToSave = {
                    currentStep: store.currentStep,
                    status: 'complete',
                    client: store.client,
                    departments: store.departments,
                    techStack: store.techStack,
                    globalPainPoints: store.globalPainPoints,
                };
                await updateSession(sessionId, dataToSave);
            } catch (err) {
                console.error('Failed to save before generating:', err);
            }
        }

        navigate('/output');
    };

    const totalProcesses = departments.reduce(
        (sum, d) => sum + d.processes.length,
        0
    );
    const totalSteps = departments.reduce(
        (sum, d) =>
            sum + d.processes.reduce((s2, p) => s2 + p.steps.length, 0),
        0
    );

    return (
        <div className="pb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Review & Generate
            </h2>
            <p className="text-gray-500 text-sm mb-6">
                Review all captured information before generating the report.
            </p>

            {/* Client Information */}
            <Card className="mb-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Client Information
                    </h3>
                    <button
                        onClick={() => setStep(0)}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        Edit
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm">
                    <div>
                        <span className="text-gray-500">Company: </span>
                        <span className="text-gray-900 font-medium">{client.name || '—'}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">Industry: </span>
                        <span className="text-gray-900">{client.industry || '—'}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">Size: </span>
                        <span className="text-gray-900">{client.size || '—'}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">Contact: </span>
                        <span className="text-gray-900">
                            {client.contactName || '—'}
                            {client.contactEmail ? ` (${client.contactEmail})` : ''}
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-500">Session Date: </span>
                        <span className="text-gray-900">{client.sessionDate || '—'}</span>
                    </div>
                </div>
            </Card>

            {/* Departments & Processes */}
            <Card className="mb-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Departments & Processes
                    </h3>
                    <button
                        onClick={() => setStep(1)}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        Edit
                    </button>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                    {departments.length} department(s), {totalProcesses} process(es),{' '}
                    {totalSteps} step(s) total
                </p>

                {departments.map((dept) => (
                    <div key={dept.id} className="mb-4 last:mb-0">
                        <h4 className="font-semibold text-gray-800 text-sm border-b border-indigo-200 pb-1 mb-2">
                            {dept.name || 'Unnamed Department'}
                            {dept.headCount ? ` (${dept.headCount} staff)` : ''}
                        </h4>
                        {dept.description && (
                            <p className="text-xs text-gray-500 mb-2">{dept.description}</p>
                        )}

                        {dept.processes.length === 0 ? (
                            <p className="text-xs text-gray-400 italic ml-3">No processes</p>
                        ) : (
                            dept.processes.map((proc) => (
                                <div
                                    key={proc.id}
                                    className="ml-3 mb-3 pl-3 border-l-2 border-gray-100"
                                >
                                    <p className="text-sm font-medium text-gray-800">
                                        {proc.name || 'Unnamed Process'}
                                    </p>
                                    <div className="text-xs text-gray-500 mt-1 space-y-0.5">
                                        {proc.owner && <p>Owner: {proc.owner}</p>}
                                        {proc.frequency && <p>Frequency: {proc.frequency}</p>}
                                        {proc.volumePerMonth && (
                                            <p>Volume: {proc.volumePerMonth}/month</p>
                                        )}
                                        {proc.automationScore > 0 && (
                                            <p>Automation Score: {proc.automationScore}/5</p>
                                        )}
                                        {proc.systems && proc.systems.length > 0 && (
                                            <p>Systems: {proc.systems.join(', ')}</p>
                                        )}
                                    </div>

                                    {proc.steps.length > 0 && (
                                        <div className="mt-2">
                                            <p className="text-xs font-medium text-gray-600 mb-1">
                                                Steps ({proc.steps.length}):
                                            </p>
                                            <ol className="list-decimal list-inside text-xs text-gray-600 space-y-0.5">
                                                {proc.steps.map((step) => (
                                                    <li key={step.id}>
                                                        {step.label || 'Unnamed'}
                                                        {step.systemUsed
                                                            ? ` — ${step.systemUsed}`
                                                            : ''}
                                                        {' '}
                                                        <span
                                                            className={`text-[10px] px-1.5 py-0.5 rounded ${step.isManual
                                                                    ? 'bg-amber-100 text-amber-700'
                                                                    : 'bg-green-100 text-green-700'
                                                                }`}
                                                        >
                                                            {step.isManual ? 'Manual' : 'Automated'}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}

                                    {proc.painPoints.length > 0 && (
                                        <div className="mt-2">
                                            <p className="text-xs font-medium text-gray-600 mb-1">
                                                Pain Points:
                                            </p>
                                            <ul className="list-disc list-inside text-xs text-red-500 space-y-0.5">
                                                {proc.painPoints.map((pp) => (
                                                    <li key={pp.id}>{pp.description || '—'}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                ))}
            </Card>

            {/* Global Pain Points */}
            <Card className="mb-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Global Pain Points
                    </h3>
                    <button
                        onClick={() => setStep(4)}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        Edit
                    </button>
                </div>
                {globalPainPoints.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">None captured</p>
                ) : (
                    <div className="space-y-1">
                        {globalPainPoints.map((gp) => (
                            <div key={gp.id} className="flex items-center justify-between text-sm">
                                <span className="text-gray-700">
                                    {gp.description || '—'}
                                </span>
                                <span className="text-xs text-gray-400">
                                    Severity: {gp.severity}/5
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* Tech Stack */}
            <Card className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">Tech Stack</h3>
                    <button
                        onClick={() => setStep(5)}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        Edit
                    </button>
                </div>
                {techStack.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">None captured</p>
                ) : (
                    <div className="space-y-1">
                        {techStack.map((tool) => (
                            <div key={tool.id} className="text-sm">
                                <span className="font-medium text-gray-800">{tool.name || '—'}</span>
                                {tool.category && (
                                    <span className="text-xs text-gray-400 ml-2">
                                        ({tool.category})
                                    </span>
                                )}
                                {tool.notes && (
                                    <span className="text-xs text-gray-500 ml-2">
                                        — {tool.notes}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* Generate Button */}
            {status === 'complete' ? (
                <div className="text-center py-4">
                    <p className="text-gray-400 text-sm">Report Already Generated</p>
                    <Button
                        variant="secondary"
                        className="mt-2"
                        onClick={() => navigate('/output')}
                    >
                        View Report
                    </Button>
                </div>
            ) : (
                <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleGenerate}
                >
                    Generate Report
                </Button>
            )}
        </div>
    );
}
