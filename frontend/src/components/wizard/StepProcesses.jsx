import React, { useState } from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function StepProcesses() {
    const departments = useDiscoveryStore((s) => s.departments);
    const addProcess = useDiscoveryStore((s) => s.addProcess);
    const updateProcess = useDiscoveryStore((s) => s.updateProcess);
    const removeProcess = useDiscoveryStore((s) => s.removeProcess);
    const setStep = useDiscoveryStore((s) => s.setStep);

    const [activeTab, setActiveTab] = useState(0);

    if (departments.length === 0) {
        return (
            <div className="text-center py-16 text-gray-400">
                <p className="text-sm">No departments available. Go back and add departments first.</p>
            </div>
        );
    }

    const currentDept = departments[activeTab] || departments[0];

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Processes</h2>
            <p className="text-gray-500 text-sm mb-6">
                Define the business processes within each department.
            </p>

            {/* Tab bar */}
            <div className="flex gap-1 mb-6 overflow-x-auto border-b border-gray-200">
                {departments.map((dept, idx) => (
                    <button
                        key={dept.id}
                        onClick={() => setActiveTab(idx)}
                        className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${idx === activeTab
                                ? 'border-indigo-600 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {dept.name || `Department ${idx + 1}`}
                    </button>
                ))}
            </div>

            {/* Process list */}
            <div className="space-y-3 mb-4">
                {currentDept.processes.length === 0 ? (
                    <div className="text-center py-12 text-gray-400">
                        <p className="text-sm">No processes added for this department yet.</p>
                    </div>
                ) : (
                    currentDept.processes.map((proc) => (
                        <Card key={proc.id}>
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={proc.name}
                                        onChange={(e) =>
                                            updateProcess(currentDept.id, proc.id, {
                                                name: e.target.value,
                                            })
                                        }
                                        placeholder="Process name *"
                                        className={`w-full text-base font-semibold bg-transparent border-b ${proc.name.trim() === ''
                                                ? 'border-red-300'
                                                : 'border-gray-200'
                                            } focus:border-indigo-500 focus:outline-none pb-1 transition-colors`}
                                    />
                                    {proc.name.trim() === '' && (
                                        <p className="text-xs text-red-500 mt-1">
                                            Process name is required
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => setStep(3)}
                                    >
                                        Configure →
                                    </Button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (window.confirm('Delete this process?')) {
                                                removeProcess(currentDept.id, proc.id);
                                            }
                                        }}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-5 h-5"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <Button
                variant="secondary"
                size="sm"
                onClick={() => addProcess(currentDept.id)}
            >
                + Add Process
            </Button>
        </div>
    );
}
