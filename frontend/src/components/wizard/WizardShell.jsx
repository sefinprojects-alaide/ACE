import React, { useState, useEffect } from 'react';
import useDiscoveryStore from '../../store/discoveryStore';
import ClientHeader from '../ui/ClientHeader';
import ProgressBar from '../ui/ProgressBar';
import Button from '../ui/Button';
import StepClientProfile from './StepClientProfile';
import StepDepartments from './StepDepartments';
import StepProcesses from './StepProcesses';
import StepProcessDetail from './StepProcessDetail';
import StepPainPoints from './StepPainPoints';
import StepTechStack from './StepTechStack';
import StepReview from './StepReview';

const stepComponents = [
    StepClientProfile,
    StepDepartments,
    StepProcesses,
    StepProcessDetail,
    StepPainPoints,
    StepTechStack,
    StepReview,
];

const stepNames = [
    'Client Profile',
    'Departments',
    'Processes',
    'Process Detail',
    'Pain Points',
    'Tech Stack',
    'Review & Generate',
];

export default function WizardShell({ isSaving, savedAt }) {
    const currentStep = useDiscoveryStore((s) => s.currentStep);
    const setStep = useDiscoveryStore((s) => s.setStep);
    const client = useDiscoveryStore((s) => s.client);
    const departments = useDiscoveryStore((s) => s.departments);

    const [visible, setVisible] = useState(true);
    const [pendingStep, setPendingStep] = useState(null);

    useEffect(() => {
        if (pendingStep !== null) {
            setVisible(false);
            const timer = setTimeout(() => {
                setStep(pendingStep);
                setPendingStep(null);
                setVisible(true);
            }, 150);
            return () => clearTimeout(timer);
        }
    }, [pendingStep, setStep]);

    const goTo = (step) => {
        if (step !== currentStep && step >= 0 && step <= 6) {
            setPendingStep(step);
        }
    };

    const canProceed = () => {
        switch (currentStep) {
            case 0:
                return client.name.trim() !== '' && client.industry !== '' && client.size !== '';
            case 1:
                return departments.length > 0 && departments.every((d) => d.name.trim() !== '');
            case 2:
                return departments.every(
                    (d) => d.processes.length > 0 && d.processes.every((p) => p.name.trim() !== '')
                );
            default:
                return true;
        }
    };

    const ActiveStep = stepComponents[currentStep];

    return (
        <div className="min-h-screen bg-gray-50">
            <ClientHeader isSaving={isSaving} savedAt={savedAt} />
            <div className="pt-16">
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <ProgressBar currentStep={currentStep} totalSteps={7} stepNames={stepNames} />
                </div>
            </div>

            <div
                className={`max-w-4xl mx-auto px-4 sm:px-6 py-8 transition-opacity duration-150 ${visible ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <ActiveStep />
            </div>

            <div className="max-w-5xl mx-auto px-6 mt-8 pt-6 border-t border-gray-100 flex items-center justify-between pb-24">
                <div>
                    {currentStep > 0 && (
                        <Button variant="ghost" onClick={() => goTo(currentStep - 1)}>
                            &larr; Back
                        </Button>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    {currentStep < 6 && (
                        <div className="relative group">
                            <Button
                                variant="primary"
                                disabled={!canProceed()}
                                onClick={() => goTo(currentStep + 1)}
                            >
                                {currentStep === 5 ? 'Complete & Review' : 'Next \u2192'}
                            </Button>
                            {!canProceed() && (
                                <div className="absolute bottom-full mb-2 right-0 bg-gray-800 text-white text-xs rounded px-3 py-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                    Please fill all required fields
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            </div>
        </div>
    );
}
