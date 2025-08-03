import React, { useState } from 'react';
import { X, Upload, Loader } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { type Job, type ApplicationCreate } from '../types/api';
import { applicationsApi } from '../services/api';

interface ApplicationModalProps {
    job: Job;
    isOpen: boolean;
    onClose: () => void;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({ job, isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        candidate_name: '',
        candidate_email: '',
        candidate_phone: '',
        resume_url: '',
        cover_letter: '',
    });

    const queryClient = useQueryClient();

    const applyMutation = useMutation({
        mutationFn: (data: ApplicationCreate) => applicationsApi.createApplication(data),
        onSuccess: () => {
            toast.success('Application submitted successfully!');
            queryClient.invalidateQueries({ queryKey: ['applications'] });
            onClose();
            setFormData({
                candidate_name: '',
                candidate_email: '',
                candidate_phone: '',
                resume_url: '',
                cover_letter: '',
            });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to submit application');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        applyMutation.mutate({
            job_id: job.id,
            ...formData,
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Apply for Position</h2>
                            <p className="text-gray-600 mt-1">
                                {job.title} at {job.company}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-500 transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="candidate_name"
                                    required
                                    value={formData.candidate_name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    name="candidate_email"
                                    required
                                    value={formData.candidate_email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="candidate_phone"
                                value={formData.candidate_phone}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="(555) 123-4567"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Resume URL
                            </label>
                            <div className="relative">
                                <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="url"
                                    name="resume_url"
                                    value={formData.resume_url}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="https://drive.google.com/your-resume"
                                />
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                                Link to your resume (Google Drive, Dropbox, etc.)
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cover Letter
                            </label>
                            <textarea
                                name="cover_letter"
                                rows={6}
                                value={formData.cover_letter}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                            />
                        </div>

                        <div className="flex justify-end space-x-4 pt-6 border-t">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={applyMutation.isPending}
                                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                            >
                                {applyMutation.isPending && <Loader className="h-4 w-4 animate-spin" />}
                                <span>{applyMutation.isPending ? 'Submitting...' : 'Submit Application'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ApplicationModal;