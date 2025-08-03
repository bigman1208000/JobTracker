from sqlalchemy.orm import Session
from sqlalchemy import and_, or_
from typing import List, Optional
from models import Job, Application, ApplicationStatusEnum, JobTypeEnum
from schemas import JobCreate, JobUpdate, ApplicationCreate, ApplicationUpdate

# Job CRUD operations
def create_job(db: Session, job: JobCreate) -> Job:
    job_data = job.dict()
    # Handle enum conversion for job_type field
    if 'job_type' in job_data and isinstance(job_data['job_type'], str):
        try:
            job_data['job_type'] = JobTypeEnum(job_data['job_type'])
        except ValueError:
            raise ValueError(f"Invalid job_type value: {job_data['job_type']}")
    
    db_job = Job(**job_data)
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

def get_jobs(
    db: Session, 
    skip: int = 0, 
    limit: int = 100,
    search: Optional[str] = None,
    location: Optional[str] = None,
    company: Optional[str] = None,
    min_salary: Optional[int] = None,
    max_salary: Optional[int] = None,
    job_type: Optional[str] = None
) -> List[Job]:
    query = db.query(Job).filter(Job.is_active == True)
    
    if search:
        search_filter = or_(
            Job.title.contains(search),
            Job.description.contains(search),
            Job.company.contains(search)
        )
        query = query.filter(search_filter)
    
    if location:
        query = query.filter(Job.location.contains(location))
    
    if company:
        query = query.filter(Job.company.contains(company))
    
    if min_salary:
        query = query.filter(Job.salary_min >= min_salary)
    
    if max_salary:
        query = query.filter(Job.salary_max <= max_salary)
    
    if job_type:
        # Convert string job_type to enum value
        try:
            job_type_enum = JobTypeEnum(job_type)
            query = query.filter(Job.job_type == job_type_enum)
        except ValueError:
            # If invalid job_type provided, return empty list
            return []
    
    return query.order_by(Job.posted_date.desc()).offset(skip).limit(limit).all()

def get_job(db: Session, job_id: int) -> Optional[Job]:
    return db.query(Job).filter(Job.id == job_id).first()

def update_job(db: Session, job_id: int, job: JobUpdate) -> Optional[Job]:
    db_job = db.query(Job).filter(Job.id == job_id).first()
    if db_job:
        update_data = job.dict(exclude_unset=True)
        for key, value in update_data.items():
            # Handle enum conversion for job_type field
            if key == 'job_type' and isinstance(value, str):
                try:
                    value = JobTypeEnum(value)
                except ValueError:
                    raise ValueError(f"Invalid job_type value: {value}")
            setattr(db_job, key, value)
        db.commit()
        db.refresh(db_job)
    return db_job

def delete_job(db: Session, job_id: int) -> bool:
    db_job = db.query(Job).filter(Job.id == job_id).first()
    if db_job:
        db.delete(db_job)
        db.commit()
        return True
    return False

# Application CRUD operations
def create_application(db: Session, application: ApplicationCreate) -> Application:
    application_data = application.dict()
    # Handle enum conversion for status field if provided
    if 'status' in application_data and isinstance(application_data['status'], str):
        try:
            application_data['status'] = ApplicationStatusEnum(application_data['status'])
        except ValueError:
            raise ValueError(f"Invalid status value: {application_data['status']}")
    
    db_application = Application(**application_data)
    db.add(db_application)
    db.commit()
    db.refresh(db_application)
    return db_application

def get_applications(
    db: Session, 
    skip: int = 0, 
    limit: int = 100,
    job_id: Optional[int] = None,
    candidate_email: Optional[str] = None,
    status: Optional[str] = None
) -> List[Application]:
    query = db.query(Application)
    
    if job_id:
        query = query.filter(Application.job_id == job_id)
    
    if candidate_email:
        query = query.filter(Application.candidate_email == candidate_email)
    
    if status:
        # Convert string status to enum value
        try:
            status_enum = ApplicationStatusEnum(status)
            query = query.filter(Application.status == status_enum)
        except ValueError:
            # If invalid status provided, return empty list
            return []
    
    return query.order_by(Application.applied_date.desc()).offset(skip).limit(limit).all()

def get_application(db: Session, application_id: int) -> Optional[Application]:
    return db.query(Application).filter(Application.id == application_id).first()

def update_application(db: Session, application_id: int, application: ApplicationUpdate) -> Optional[Application]:
    db_application = db.query(Application).filter(Application.id == application_id).first()
    if db_application:
        update_data = application.dict(exclude_unset=True)
        for key, value in update_data.items():
            # Handle enum conversion for status field
            if key == 'status' and isinstance(value, str):
                try:
                    value = ApplicationStatusEnum(value)
                except ValueError:
                    raise ValueError(f"Invalid status value: {value}")
            setattr(db_application, key, value)
        db.commit()
        db.refresh(db_application)
    return db_application