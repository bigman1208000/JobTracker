from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
from typing import List, Optional
import uvicorn

from database import get_db, engine
from models import Base, ApplicationStatusEnum
from schemas import (
    JobCreate, JobResponse, JobUpdate,
    ApplicationCreate, ApplicationResponse, ApplicationUpdate
)
from crud import (
    create_job, get_jobs, get_job, update_job, delete_job,
    create_application, get_applications, get_application, update_application
)

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="JobTracker API",
    description="A comprehensive job board API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer(auto_error=False)

@app.get("/")
async def root():
    return {"message": "JobTracker API is running"}

# Job endpoints
@app.get("/api/jobs", response_model=List[JobResponse])
async def list_jobs(
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    location: Optional[str] = None,
    company: Optional[str] = None,
    min_salary: Optional[int] = None,
    max_salary: Optional[int] = None,
    job_type: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """List all jobs with optional search and filters"""
    # Validate job_type if provided
    if job_type:
        from models import JobTypeEnum
        valid_job_types = [jt.value for jt in JobTypeEnum]
        if job_type not in valid_job_types:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid job_type. Must be one of: {valid_job_types}"
            )
    
    jobs = get_jobs(
        db, skip=skip, limit=limit, search=search, 
        location=location, company=company,
        min_salary=min_salary, max_salary=max_salary,
        job_type=job_type
    )
    return jobs

@app.get("/api/jobs/{job_id}", response_model=JobResponse)
async def get_job_details(job_id: int, db: Session = Depends(get_db)):
    """Get specific job details"""
    job = get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@app.post("/api/jobs", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
async def create_new_job(job: JobCreate, db: Session = Depends(get_db)):
    """Create new job posting"""
    return create_job(db, job)

@app.put("/api/jobs/{job_id}", response_model=JobResponse)
async def update_job_details(job_id: int, job: JobUpdate, db: Session = Depends(get_db)):
    """Update job details"""
    updated_job = update_job(db, job_id, job)
    if not updated_job:
        raise HTTPException(status_code=404, detail="Job not found")
    return updated_job

@app.delete("/api/jobs/{job_id}")
async def delete_job_posting(job_id: int, db: Session = Depends(get_db)):
    """Delete job posting"""
    success = delete_job(db, job_id)
    if not success:
        raise HTTPException(status_code=404, detail="Job not found")
    return {"message": "Job deleted successfully"}

# Application endpoints
@app.get("/api/applications", response_model=List[ApplicationResponse])
async def list_applications(
    skip: int = 0,
    limit: int = 100,
    job_id: Optional[int] = None,
    candidate_email: Optional[str] = None,
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """List applications with optional filters"""
    # Validate status if provided
    if status:
        valid_statuses = [s.value for s in ApplicationStatusEnum]
        if status not in valid_statuses:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid status. Must be one of: {valid_statuses}"
            )
    
    applications = get_applications(
        db, skip=skip, limit=limit, job_id=job_id,
        candidate_email=candidate_email, status=status
    )
    return applications

@app.get("/api/applications/{application_id}", response_model=ApplicationResponse)
async def get_application_details(application_id: int, db: Session = Depends(get_db)):
    """Get specific application details"""
    application = get_application(db, application_id)
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    return application

@app.post("/api/applications", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
async def submit_application(application: ApplicationCreate, db: Session = Depends(get_db)):
    """Submit job application"""
    # Check if job exists
    job = get_job(db, application.job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    return create_application(db, application)

@app.put("/api/applications/{application_id}", response_model=ApplicationResponse)
async def update_application_status(
    application_id: int, 
    application: ApplicationUpdate, 
    db: Session = Depends(get_db)
):
    """Update application status"""
    updated_application = update_application(db, application_id, application)
    if not updated_application:
        raise HTTPException(status_code=404, detail="Application not found")
    return updated_application

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)