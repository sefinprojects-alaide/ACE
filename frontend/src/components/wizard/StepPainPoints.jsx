import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function StepPainPoints() {
    const globalPainPoints = useDiscoveryStore((s) => s.globalPainPoints);
    const addGlobalPainPoint = useDiscoveryStore((s) => s.addGlobalPainPoint);
    const updateGlobalPainPoint = useDiscoveryStore((s) => s.updateGlobalPainPoint);
    const removeGlobalPainPoint = useDiscoveryStore((s) => s.removeGlobalPainPoint);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Global Pain Points
            </h2>
            <p className="text-gray-500 text-sm mb-6">
                Capture any pain points that span across departments or are not tied to a
                specific process.
            </p>

            {globalPainPoints.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-10 h-10 mx-auto mb-3 text-gray-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                    </svg>
                    <p className="text-sm">No global pain points added yet.</p>
                </div>
            ) : (
                <div className="space-y-3 mb-4">
                    {globalPainPoints.map((gp) => (
                        <Card key={gp.id}>
                            <div className="flex items-start gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={gp.description}
                                        onChange={(e) =>
                                            updateGlobalPainPoint(gp.id, {
                                                description: e.target.value,
                                            })
                                        }
                                        placeholder="Describe the pain point"
                                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
                                    />
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500 font-medium">
                                            Severity:
                                        </span>
                                        {[1, 2, 3, 4, 5].map((level) => (
                                            <button
                                                key={level}
                                                type="button"
                                                onClick={() =>
                                                    updateGlobalPainPoint(gp.id, { severity: level })
                                                }
                                                className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${gp.severity === level
                                                        ? 'bg-indigo-600 text-white'
                                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeGlobalPainPoint(gp.id)}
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
                        </Card>
                    ))}
                </div>
            )}

            <Button variant="secondary" size="sm" onClick={addGlobalPainPoint}>
                + Add Pain Point
            </Button>
        </div>
    );
}
