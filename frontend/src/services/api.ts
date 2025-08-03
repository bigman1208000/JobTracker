import axios from 'axios';
import type { Job, Application, JobCreate, ApplicationCreate, JobFilters, ApplicationFilters } from '../types/api';

const API_BASE_URL = 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Jobs API
export const jobsApi = {
    getJobs: (filters: JobFilters = {}): Promise<Job[]> => {
        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                params.append(key, value?.toString() ?? '');
            }
        });

        return api.get(`/api/jobs?${params.toString()}`).then(response => response.data);
    },

    getJob: (id: number): Promise<Job> => {
        return api.get(`/api/jobs/${id}`).then(response => response.data);
    },

    createJob: (job: JobCreate): Promise<Job> => {
        return api.post('/api/jobs', job).then(response => response.data);
    },

    updateJob: (id: number, job: Partial<JobCreate>): Promise<Job> => {
        return api.put(`/api/jobs/${id}`, job).then(response => response.data);
    },

    deleteJob: (id: number): Promise<void> => {
        return api.delete(`/api/jobs/${id}`).then(response => response.data);
    },
};

// Applications API
export const applicationsApi = {
    getApplications: (filters: ApplicationFilters = {}): Promise<Application[]> => {
        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                params.append(key, value?.toString() ?? '');
            }
        });

        return api.get(`/api/applications?${params.toString()}`).then(response => response.data);
    },

    getApplication: (id: number): Promise<Application> => {
        return api.get(`/api/applications/${id}`).then(response => response.data);
    },

    createApplication: (application: ApplicationCreate): Promise<Application> => {
        return api.post('/api/applications', application).then(response => response.data);
    },

    updateApplication: (id: number, application: Partial<ApplicationCreate>): Promise<Application> => {
        return api.put(`/api/applications/${id}`, application).then(response => response.data);
    },
};

// Export combined API
export default {
    ...jobsApi,
    ...applicationsApi,
};