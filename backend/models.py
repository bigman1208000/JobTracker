from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base
import enum

class JobTypeEnum(enum.Enum):
    FULL_TIME = "full-time"
    PART_TIME = "part-time"
    CONTRACT = "contract"
    FREELANCE = "freelance"
    INTERNSHIP = "internship"

class ApplicationStatusEnum(enum.Enum):
    PENDING = "pending"
    REVIEWING = "reviewing"
    INTERVIEWED = "interviewed"
    REJECTED = "rejected"
    ACCEPTED = "accepted"

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False, index=True)
    company = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    location = Column(String(100), index=True)
    salary_min = Column(Integer)
    salary_max = Column(Integer)
    job_type = Column(Enum(JobTypeEnum), default=JobTypeEnum.FULL_TIME)
    requirements = Column(Text)
    benefits = Column(Text)
    is_remote = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)
    posted_date = Column(DateTime(timezone=True), server_default=func.now())
    updated_date = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    applications = relationship("Application", back_populates="job", cascade="all, delete")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False)
    candidate_name = Column(String(100), nullable=False)
    candidate_email = Column(String(100), nullable=False, index=True)
    candidate_phone = Column(String(20))
    resume_url = Column(String(500))
    cover_letter = Column(Text)
    status = Column(Enum(ApplicationStatusEnum), default=ApplicationStatusEnum.PENDING)
    applied_date = Column(DateTime(timezone=True), server_default=func.now())
    updated_date = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    job = relationship("Job", back_populates="applications")