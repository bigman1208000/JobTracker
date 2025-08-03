from pydantic import BaseModel, EmailStr, validator
from typing import Optional, List
from datetime import datetime
from models import JobTypeEnum, ApplicationStatusEnum

# Job schemas
class JobBase(BaseModel):
    title: str
    company: str
    description: str
    location: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    job_type: JobTypeEnum = JobTypeEnum.FULL_TIME
    requirements: Optional[str] = None
    benefits: Optional[str] = None
    is_remote: bool = False

class JobCreate(JobBase):
    pass

class JobUpdate(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    job_type: Optional[JobTypeEnum] = None
    requirements: Optional[str] = None
    benefits: Optional[str] = None
    is_remote: Optional[bool] = None
    is_active: Optional[bool] = None

class JobResponse(JobBase):
    id: int
    is_active: bool
    posted_date: datetime
    updated_date: Optional[datetime] = None

    class Config:
        from_attributes = True

# Application schemas
class ApplicationBase(BaseModel):
    job_id: int
    candidate_name: str
    candidate_email: EmailStr
    candidate_phone: Optional[str] = None
    resume_url: Optional[str] = None
    cover_letter: Optional[str] = None

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationUpdate(BaseModel):
    candidate_name: Optional[str] = None
    candidate_email: Optional[EmailStr] = None
    candidate_phone: Optional[str] = None
    resume_url: Optional[str] = None
    cover_letter: Optional[str] = None
    status: Optional[ApplicationStatusEnum] = None

class ApplicationResponse(ApplicationBase):
    id: int
    status: ApplicationStatusEnum
    applied_date: datetime
    updated_date: Optional[datetime] = None
    job: JobResponse

    class Config:
        from_attributes = True