import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
    ArrowLeft,
    MapPin,
    Building,
    DollarSign,
    Clock,
    Users,
    Wifi,
    Calendar,
    Loader,
    AlertCircle,
    Trash2,
} from 'lucide-react';
import ApplicationModal from '../components/ApplicationModal';
import { jobsApi } from '../services/api';
import { formatSalary, formatDate, getJobTypeColor } from '../utils/formatting';

const JobDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [showApplicationModal, setShowApplicationModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        data: job,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['job', id],
        queryFn: () => jobsApi.getJob(Number(id)),
        enabled: !!id,
    });

    const handleDelete = async () => {
        if (!job) return;
        
        setIsDeleting(true);
        try {
            await jobsApi.deleteJob(job.id);
            queryClient.invalidateQueries({ queryKey: ['jobs'] });
            navigate('/', { replace: true });
        } catch (error) {
            console.error('Failed to delete job:', error);
        } finally {
            setIsDeleting(false);
            setShowDeleteConfirm(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-2 text-gray-600">Loading job details...</span>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                    <p className="text-red-800">
                        Job not found or failed to load. Please try again later.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6">
                <Link
                    to="/"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors mb-4"
                >
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Back to Jobs
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="px-6 py-8 border-b border-gray-200">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
                            <div className="flex items-center text-gray-600 mb-4">
                                <Building className="h-5 w-5 mr-2" />
                                <span className="text-lg font-medium">{job.company}</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end space-y-3">
                            <span
                                className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getJobTypeColor(
                                    job.job_type
                                )}`}
                            >
                                {job.job_type.replace('-', ' ').toUpperCase()}
                            </span>
                            {job.is_remote && (
                                <div className="flex items-center text-green-600">
                                    <Wifi className="h-4 w-4 mr-1" />
                                    <span className="text-sm font-medium">Remote Work Available</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        {job.location && (
                            <div className="flex items-center text-gray-600">
                                <MapPin className="h-5 w-5 mr-2" />
                                <span>{job.location}</span>
                            </div>
                        )}
                        {(job.salary_min || job.salary_max) && (
                            <div className="flex items-center text-gray-600">
                                <DollarSign className="h-5 w-5 mr-2" />
                                <span>{formatSalary(job.salary_min, job.salary_max)}</span>
                            </div>
                        )}
                        <div className="flex items-center text-gray-600">
                            <Calendar className="h-5 w-5 mr-2" />
                            <span>Posted {formatDate(job.posted_date)}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setShowApplicationModal(true)}
                            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
                        >
                            Apply for this Position
                        </button>
                        
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors font-medium flex items-center"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Job
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="px-6 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            {/* Description */}
                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                                <div className="prose max-w-none">
                                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {job.description}
                                    </p>
                                </div>
                            </section>

                            {/* Requirements */}
                            {job.requirements && (
                                <section>
                                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
                                    <div className="prose max-w-none">
                                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                            {job.requirements}
                                        </p>
                                    </div>
                                </section>
                            )}

                            {/* Benefits */}
                            {job.benefits && (
                                <section>
                                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits</h2>
                                    <div className="prose max-w-none">
                                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                            {job.benefits}
                                        </p>
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Overview</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Job Type</span>
                                        <span className="font-medium text-gray-900">
                                            {job.job_type.replace('-', ' ').charAt(0).toUpperCase() +
                                                job.job_type.replace('-', ' ').slice(1)}
                                        </span>
                                    </div>
                                    {job.location && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-600">Location</span>
                                            <span className="font-medium text-gray-900">{job.location}</span>
                                        </div>
                                    )}
                                    {(job.salary_min || job.salary_max) && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-600">Salary</span>
                                            <span className="font-medium text-gray-900">
                                                {formatSalary(job.salary_min, job.salary_max)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Remote Work</span>
                                        <span className="font-medium text-gray-900">
                                            {job.is_remote ? 'Yes' : 'No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Posted</span>
                                        <span className="font-medium text-gray-900">{formatDate(job.posted_date)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Ready to Apply?</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    Submit your application and we'll get back to you within 2-3 business days.
                                </p>
                                <button
                                    onClick={() => setShowApplicationModal(true)}
                                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ApplicationModal
                job={job}
                isOpen={showApplicationModal}
                onClose={() => setShowApplicationModal(false)}
            />

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Job</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete "{job.title}"? This action cannot be undone.
                        </p>
                        <div className="flex items-center justify-end space-x-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                            >
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobDetails;