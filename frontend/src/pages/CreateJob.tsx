import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Loader, Building, MapPin, DollarSign, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { jobsApi } from '../services/api';
import { type JobCreate, JobTypeEnum } from '../types/api';

const CreateJob: React.FC = () => {
    const [formData, setFormData] = useState<JobCreate>({
        title: '',
        company: '',
        description: '',
        location: '',
        salary_min: undefined,
        salary_max: undefined,
        job_type: JobTypeEnum.FULL_TIME,
        requirements: '',
        benefits: '',
        is_remote: false,
    });

    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const createJobMutation = useMutation({
        mutationFn: (data: JobCreate) => jobsApi.createJob(data),
        onSuccess: (newJob) => {
            toast.success('Job posted successfully!');
            queryClient.invalidateQueries({ queryKey: ['jobs'] });
            navigate(`/jobs/${newJob.id}`);
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to create job');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Clean up salary fields
        const cleanedData = {
            ...formData,
            salary_min: formData.salary_min || undefined,
            salary_max: formData.salary_max || undefined,
        };

        createJobMutation.mutate(cleanedData);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;

        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData({ ...formData, [name]: checked });
        } else if (name === 'salary_min' || name === 'salary_max') {
            setFormData({ ...formData, [name]: value ? parseInt(value) : undefined });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const jobTypeOptions = [
        { value: JobTypeEnum.FULL_TIME, label: 'Full Time' },
        { value: JobTypeEnum.PART_TIME, label: 'Part Time' },
        { value: JobTypeEnum.CONTRACT, label: 'Contract' },
        { value: JobTypeEnum.FREELANCE, label: 'Freelance' },
        { value: JobTypeEnum.INTERNSHIP, label: 'Internship' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Post a New Job</h1>
                <p className="text-gray-600">
                    Create a job posting to attract top talent to your organization
                </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Title *
                            </label>
                            <div className="relative">
                                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., Senior Software Engineer"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Company *
                            </label>
                            <div className="relative">
                                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    name="company"
                                    required
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., TechCorp Inc."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location and Job Type */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Location
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., San Francisco, CA"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Type
                            </label>
                            <select
                                name="job_type"
                                value={formData.job_type}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                {jobTypeOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-center pt-8">
                            <input
                                type="checkbox"
                                name="is_remote"
                                checked={formData.is_remote}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="is_remote" className="ml-2 text-sm text-gray-700">
                                Remote work available
                            </label>
                        </div>
                    </div>

                    {/* Salary Range */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Minimum Salary (Annual)
                            </label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="number"
                                    name="salary_min"
                                    value={formData.salary_min || ''}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., 80000"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Maximum Salary (Annual)
                            </label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="number"
                                    name="salary_max"
                                    value={formData.salary_max || ''}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., 120000"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Job Description *
                        </label>
                        <textarea
                            name="description"
                            required
                            rows={6}
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            placeholder="Provide a detailed description of the role, responsibilities, and what the candidate will be working on..."
                        />
                    </div>

                    {/* Requirements */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Requirements
                        </label>
                        <textarea
                            name="requirements"
                            rows={4}
                            value={formData.requirements}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            placeholder="List the required skills, experience, education, and qualifications..."
                        />
                    </div>

                    {/* Benefits */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Benefits
                        </label>
                        <textarea
                            name="benefits"
                            rows={4}
                            value={formData.benefits}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            placeholder="Describe the benefits, perks, and what makes your company a great place to work..."
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end space-x-4 pt-6 border-t">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={createJobMutation.isPending}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                        >
                            {createJobMutation.isPending && <Loader className="h-4 w-4 animate-spin" />}
                            <span>{createJobMutation.isPending ? 'Posting...' : 'Post Job'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateJob;