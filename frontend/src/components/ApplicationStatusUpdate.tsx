import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import type { Application, ApplicationCreate } from '../types/api';
import { ApplicationStatusEnum } from '../types/api';
import { applicationsApi } from '../services/api';

interface ApplicationStatusUpdateProps {
    application: Application;
}

const ApplicationStatusUpdate: React.FC<ApplicationStatusUpdateProps> = ({ application }) => {
    const queryClient = useQueryClient();

    const updateStatusMutation = useMutation({
        mutationFn: (newStatus: ApplicationStatusEnum) =>
            applicationsApi.updateApplication(application.id, { 
                ...application,
                status: newStatus 
            } as ApplicationCreate),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['applications'] });
            toast.success('Application status updated successfully');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to update application status');
        },
    });

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value as ApplicationStatusEnum;
        updateStatusMutation.mutate(newStatus);
    };

    return (
        <div className="relative">
            <select
                value={application.status}
                onChange={handleStatusChange}
                disabled={updateStatusMutation.isPending}
                className={`w-full px-3 py-2 text-sm font-medium rounded-full
                    ${getStatusColor(application.status)}
                    border-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-colors cursor-pointer`}
            >
                {Object.values(ApplicationStatusEnum).map((status) => (
                    <option key={status} value={status} className="text-gray-900 bg-white">
                        {formatStatus(status)}
                    </option>
                ))}
            </select>
        </div>
    );
};

// Helper functions
const getStatusColor = (status: ApplicationStatusEnum) => {
    switch (status) {
        case ApplicationStatusEnum.PENDING:
            return 'bg-yellow-100 text-yellow-800';
        case ApplicationStatusEnum.REVIEWING:
            return 'bg-blue-100 text-blue-800';
        case ApplicationStatusEnum.INTERVIEWED:
            return 'bg-purple-100 text-purple-800';
        case ApplicationStatusEnum.ACCEPTED:
            return 'bg-green-100 text-green-800';
        case ApplicationStatusEnum.REJECTED:
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const formatStatus = (status: string): string => {
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

export default ApplicationStatusUpdate; 