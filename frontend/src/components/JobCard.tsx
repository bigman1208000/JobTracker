import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building, DollarSign, Clock, Wifi } from 'lucide-react';
import { type Job } from '../types/api';
import { formatSalary, formatDate, getJobTypeColor } from '../utils/formatting';

interface JobCardProps {
    job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
    return (
        <Link
            to={`/jobs/${job.id}`}
            className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                        {job.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-2">
                        <Building className="h-4 w-4 mr-1" />
                        <span className="text-sm font-medium">{job.company}</span>
                    </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                    <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getJobTypeColor(
                            job.job_type
                        )}`}
                    >
                        {job.job_type.replace('-', ' ').toUpperCase()}
                    </span>
                    {job.is_remote && (
                        <div className="flex items-center text-green-600">
                            <Wifi className="h-3 w-3 mr-1" />
                            <span className="text-xs font-medium">Remote</span>
                        </div>
                    )}
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {job.description.substring(0, 150)}...
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                    {job.location && (
                        <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{job.location}</span>
                        </div>
                    )}
                    {(job.salary_min || job.salary_max) && (
                        <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            <span>{formatSalary(job.salary_min, job.salary_max)}</span>
                        </div>
                    )}
                </div>
                <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{formatDate(job.posted_date)}</span>
                </div>
            </div>
        </Link>
    );
};

export default JobCard;