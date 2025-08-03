import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader, AlertCircle, Mail, Phone, FileText, Calendar, Filter } from 'lucide-react';
import { applicationsApi } from '../services/api';
import { formatDate } from '../utils/formatting';
import { ApplicationStatusEnum } from '../types/api';
import ApplicationStatusUpdate from '../components/ApplicationStatusUpdate';

const Applications: React.FC = () => {
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [emailFilter, setEmailFilter] = useState<string>('');

    const {
        data: applications,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['applications', statusFilter, emailFilter],
        queryFn: () => applicationsApi.getApplications({ status: statusFilter, candidate_email: emailFilter }),
    });

    const statusOptions = [
        { value: '', label: 'All Status' },
        { value: 'pending', label: 'Pending' },
        { value: 'reviewing', label: 'Reviewing' },
        { value: 'interviewed', label: 'Interviewed' },
        { value: 'rejected', label: 'Rejected' },
        { value: 'accepted', label: 'Accepted' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Applications</h1>
                <p className="text-gray-600">
                    Manage and track all job applications submitted through the platform
                </p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex items-center space-x-2 mb-4">
                    <Filter className="h-5 w-5 text-gray-400" />
                    <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Application Status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {statusOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Candidate Email
                        </label>
                        <input
                            type="email"
                            value={emailFilter}
                            onChange={(e) => setEmailFilter(e.target.value)}
                            placeholder="Search by email..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {isLoading && (
                <div className="flex items-center justify-center py-12">
                    <Loader className="h-8 w-8 animate-spin text-blue-600" />
                    <span className="ml-2 text-gray-600">Loading applications...</span>
                </div>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                        <p className="text-red-800">
                            Failed to load applications. Please try again later.
                        </p>
                    </div>
                </div>
            )}

            {applications && applications.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <div className="bg-gray-50 rounded-lg p-8">
                        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
                        <p className="text-gray-600">
                            No job applications match your current filters.
                        </p>
                    </div>
                </div>
            )}

            {applications && applications.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-600">
                            Found {applications.length} application{applications.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {applications.map((application) => (
                            <div
                                key={application.id}
                                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            {application.job.title}
                                        </h3>
                                        <p className="text-gray-600 mb-2">{application.job.company}</p>
                                        <p className="text-sm text-gray-500">
                                            Applied {formatDate(application.applied_date)}
                                        </p>
                                    </div>
                                    <div className="w-40">
                                        <ApplicationStatusUpdate application={application} />
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                                        <div className="flex items-center">
                                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                                            <span className="text-sm text-gray-600">{application.candidate_email}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-900">
                                                {application.candidate_name}
                                            </span>
                                        </div>
                                        {application.candidate_phone && (
                                            <div className="flex items-center">
                                                <Phone className="h-4 w-4 text-gray-400 mr-2" />
                                                <span className="text-sm text-gray-600">{application.candidate_phone}</span>
                                            </div>
                                        )}
                                    </div>

                                    {application.cover_letter && (
                                        <div className="mt-4">
                                            <h4 className="text-sm font-medium text-gray-900 mb-2">Cover Letter</h4>
                                            <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3 line-clamp-3">
                                                {application.cover_letter}
                                            </p>
                                        </div>
                                    )}

                                    {application.resume_url && (
                                        <div className="mt-4">
                                            <a
                                                href={application.resume_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                            >
                                                <FileText className="h-4 w-4 mr-2" />
                                                View Resume
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Applications;