import React from 'react';
import Button from '../ui/Button';

export default function DownloadPanel({ pdfBlob, clientName, sessionDate }) {
    const handleDownload = () => {
        if (!pdfBlob) return;
        const safeName = (clientName || 'Client').replace(/\s+/g, '_');
        const safeDate = sessionDate || 'undated';
        const filename = `ALAIDE_Discovery_${safeName}_${safeDate}.pdf`;
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col items-center">
            <div className="w-16 h-16 mb-4 rounded-full bg-green-100 flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-green-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                    />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Ready</h2>
            <p className="text-sm text-gray-500 mb-6">
                Your discovery report has been generated successfully.
            </p>
            <Button variant="primary" size="lg" onClick={handleDownload}>
                Download PDF Report
            </Button>
        </div>
    );
}
