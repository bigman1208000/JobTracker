import { JobTypeEnum } from '../types/api';

export const formatSalary = (min?: number, max?: number): string => {
    if (!min && !max) return 'Not specified';

    if (min && max) {
        return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    }

    if (min) {
        return `$${min.toLocaleString()}+`;
    }

    if (max) {
        return `Up to $${max.toLocaleString()}`;
    }

    return 'Not specified';
};

export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
        return '1 day ago';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
    } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return months === 1 ? '1 month ago' : `${months} months ago`;
    } else {
        const years = Math.floor(diffDays / 365);
        return years === 1 ? '1 year ago' : `${years} years ago`;
    }
};

export const getJobTypeColor = (jobType: JobTypeEnum): string => {
    switch (jobType) {
        case JobTypeEnum.FULL_TIME:
            return 'bg-green-100 text-green-800';
        case JobTypeEnum.PART_TIME:
            return 'bg-blue-100 text-blue-800';
        case JobTypeEnum.CONTRACT:
            return 'bg-purple-100 text-purple-800';
        case JobTypeEnum.FREELANCE:
            return 'bg-orange-100 text-orange-800';
        case JobTypeEnum.INTERNSHIP:
            return 'bg-pink-100 text-pink-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};