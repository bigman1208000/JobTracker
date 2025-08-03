import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader, AlertCircle } from 'lucide-react';
import JobCard from '../components/JobCard';
import SearchFilters from '../components/SearchFilters';
import { jobsApi } from '../services/api';
import type { Job } from '../types/api';

const Home: React.FC = () => {
    const [filters, setFilters] = useState({
        search: '',
        location: '',
        company: '',
        min_salary: '',
        max_salary: '',
        job_type: '',
    });

    const [appliedFilters, setAppliedFilters] = useState(filters);

    const {
        data: jobs,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['jobs', appliedFilters],
        queryFn: () => jobsApi.getJobs(appliedFilters),
    });

    const handleFilterChange = (key: string, value: string) => {
        setFilters({ ...filters, [key]: value });
    };

    const handleSearch = () => {
        console.log(filters);
        setAppliedFilters(filters);
        refetch();
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Dream Job</h1>
                <p className="text-gray-600">
                    Discover thousands of job opportunities from top companies
                </p>
            </div>

            <SearchFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onSearch={handleSearch}
            />

            {isLoading && (
                <div className="flex items-center justify-center py-12">
                    <Loader className="h-8 w-8 animate-spin text-blue-600" />
                    <span className="ml-2 text-gray-600">Loading jobs...</span>
                </div>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                        <p className="text-red-800">
                            Failed to load jobs. Please try again later.
                        </p>
                    </div>
                </div>
            )}

            {jobs && jobs.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <div className="bg-gray-50 rounded-lg p-8">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                        <p className="text-gray-600 mb-4">
                            Try adjusting your search criteria or check back later for new opportunities.
                        </p>
                        <button
                            onClick={() => {
                                setFilters({
                                    search: '',
                                    location: '',
                                    company: '',
                                    min_salary: '',
                                    max_salary: '',
                                    job_type: '',
                                });
                                setAppliedFilters({
                                    search: '',
                                    location: '',
                                    company: '',
                                    min_salary: '',
                                    max_salary: '',
                                    job_type: '',
                                });
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>
            )}

            {jobs && jobs.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-600">
                            Found {jobs.length} job{jobs.length !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <div className="grid gap-6">
                        {jobs.map((job: Job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;