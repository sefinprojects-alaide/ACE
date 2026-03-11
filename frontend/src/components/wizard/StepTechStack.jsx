import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Button from '../ui/Button';
import Select from '../ui/Select';

const categoryOptions = [
    { value: 'CRM', label: 'CRM' },
    { value: 'ERP', label: 'ERP' },
    { value: 'Communication', label: 'Communication' },
    { value: 'Finance', label: 'Finance' },
    { value: 'HR', label: 'HR' },
    { value: 'Project Management', label: 'Project Management' },
    { value: 'Custom Built', label: 'Custom Built' },
    { value: 'Other', label: 'Other' },
];

export default function StepTechStack() {
    const techStack = useDiscoveryStore((s) => s.techStack);
    const addTechStack = useDiscoveryStore((s) => s.addTechStack);
    const updateTechStack = useDiscoveryStore((s) => s.updateTechStack);
    const removeTechStack = useDiscoveryStore((s) => s.removeTechStack);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Tech Stack</h2>
            <p className="text-gray-500 text-sm mb-6">
                Document the tools and systems the client currently uses.
            </p>

            {techStack.length === 0 ? (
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
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                    </svg>
                    <p className="text-sm">No tools added yet.</p>
                </div>
            ) : (
                <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-gray-500 border-b border-gray-200">
                                <th className="pb-2 pr-4 font-medium">Name</th>
                                <th className="pb-2 pr-4 font-medium">Category</th>
                                <th className="pb-2 pr-4 font-medium">Notes</th>
                                <th className="pb-2 w-10"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {techStack.map((tool) => (
                                <tr key={tool.id} className="border-b border-gray-100">
                                    <td className="py-2 pr-4">
                                        <input
                                            type="text"
                                            value={tool.name}
                                            onChange={(e) =>
                                                updateTechStack(tool.id, { name: e.target.value })
                                            }
                                            placeholder="Tool name"
                                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        />
                                    </td>
                                    <td className="py-2 pr-4">
                                        <select
                                            value={tool.category}
                                            onChange={(e) =>
                                                updateTechStack(tool.id, { category: e.target.value })
                                            }
                                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                                        >
                                            <option value="">Select...</option>
                                            {categoryOptions.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="py-2 pr-4">
                                        <input
                                            type="text"
                                            value={tool.notes}
                                            onChange={(e) =>
                                                updateTechStack(tool.id, { notes: e.target.value })
                                            }
                                            placeholder="Notes"
                                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        />
                                    </td>
                                    <td className="py-2">
                                        <button
                                            type="button"
                                            onClick={() => removeTechStack(tool.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="w-4 h-4"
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
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Button variant="secondary" size="sm" onClick={addTechStack}>
                + Add Tool
            </Button>
        </div>
    );
}
