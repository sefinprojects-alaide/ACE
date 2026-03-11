import React from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function StepDepartments() {
    const departments = useDiscoveryStore((s) => s.departments);
    const addDepartment = useDiscoveryStore((s) => s.addDepartment);
    const updateDepartment = useDiscoveryStore((s) => s.updateDepartment);
    const removeDepartment = useDiscoveryStore((s) => s.removeDepartment);

    const handleDelete = (id) => {
        if (departments.length <= 1) {
            return;
        }
        if (window.confirm('Are you sure you want to delete this department?')) {
            removeDepartment(id);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Departments</h2>
                    <p className="text-gray-500 text-sm">
                        Add the departments involved in this discovery session.
                    </p>
                </div>
                <Button variant="primary" size="sm" onClick={addDepartment}>
                    + Add Department
                </Button>
            </div>

            {departments.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-12 h-12 mx-auto mb-3 text-gray-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                    </svg>
                    <p className="text-sm">No departments added yet.</p>
                    <p className="text-xs mt-1">Click "Add Department" to get started.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {departments.map((dept) => (
                        <Card key={dept.id}>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 space-y-3">
                                    <input
                                        type="text"
                                        value={dept.name}
                                        onChange={(e) =>
                                            updateDepartment(dept.id, { name: e.target.value })
                                        }
                                        placeholder="Department name *"
                                        className={`w-full text-lg font-semibold bg-transparent border-b ${dept.name.trim() === ''
                                                ? 'border-red-300'
                                                : 'border-gray-200'
                                            } focus:border-indigo-500 focus:outline-none pb-1 transition-colors`}
                                    />
                                    {dept.name.trim() === '' && (
                                        <p className="text-xs text-red-500">Department name is required</p>
                                    )}
                                    <textarea
                                        value={dept.description}
                                        onChange={(e) =>
                                            updateDepartment(dept.id, { description: e.target.value })
                                        }
                                        placeholder="Description (optional)"
                                        rows={2}
                                        className="w-full text-sm text-gray-600 bg-transparent border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                                    />
                                    <div className="w-40">
                                        <label className="block text-xs text-gray-500 mb-1">
                                            Head Count
                                        </label>
                                        <input
                                            type="number"
                                            value={dept.headCount}
                                            onChange={(e) =>
                                                updateDepartment(dept.id, { headCount: e.target.value })
                                            }
                                            placeholder="0"
                                            min="0"
                                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(dept.id)}
                                    className={`text-gray-400 hover:text-red-500 transition-colors p-1 ${departments.length <= 1
                                            ? 'opacity-30 cursor-not-allowed'
                                            : ''
                                        }`}
                                    title={
                                        departments.length <= 1
                                            ? 'Cannot delete the only department'
                                            : 'Delete department'
                                    }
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
        </div>
    );
}
