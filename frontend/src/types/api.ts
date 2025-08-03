export enum JobTypeEnum {
    FULL_TIME = 'full-time',
    PART_TIME = 'part-time',
    CONTRACT = 'contract',
    FREELANCE = 'freelance',
    INTERNSHIP = 'internship',
}

export enum ApplicationStatusEnum {
    PENDING = 'pending',
    REVIEWING = 'reviewing',
    INTERVIEWED = 'interviewed',
    REJECTED = 'rejected',
    ACCEPTED = 'accepted',
}

export interface Job {
    id: number;
    title: string;
    company: string;
    description: string;
    location?: string;
    salary_min?: number;
    salary_max?: number;
    job_type: JobTypeEnum;
    requirements?: string;
    benefits?: string;
    is_remote: boolean;
    is_active: boolean;
    posted_date: string;
    updated_date?: string;
}

export interface JobCreate {
    title: string;
    company: string;
    description: string;
    location?: string;
    salary_min?: number;
    salary_max?: number;
    job_type: JobTypeEnum;
    requirements?: string;
    benefits?: string;
    is_remote: boolean;
}

export interface Application {
    id: number;
    job_id: number;
    candidate_name: string;
    candidate_email: string;
    candidate_phone?: string;
    resume_url?: string;
    cover_letter?: string;
    status: ApplicationStatusEnum;
    applied_date: string;
    updated_date?: string;
    job: Job;
}

export interface ApplicationCreate {
    job_id: number;
    candidate_name: string;
    candidate_email: string;
    candidate_phone?: string;
    resume_url?: string;
    cover_letter?: string;
    status?: ApplicationStatusEnum;
}

export interface JobFilters {
    search?: string;
    location?: string;
    company?: string;
    min_salary?: string;
    max_salary?: string;
    job_type?: string;
}

export interface ApplicationFilters {
    job_id?: number;
    candidate_email?: string;
    status?: string;
}