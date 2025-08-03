from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Job, JobTypeEnum
from datetime import datetime, timedelta

# Drop all tables and recreate them
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

def seed_database():
    db = SessionLocal()
    
    # Sample job data
    sample_jobs = [
        {
            "title": "Senior Software Engineer",
            "company": "TechCorp Inc.",
            "description": "We are looking for a senior software engineer to join our team. You will be responsible for designing and implementing scalable web applications using modern technologies.",
            "location": "San Francisco, CA",
            "salary_min": 120000,
            "salary_max": 180000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "5+ years of experience with Python, React, and PostgreSQL. Strong problem-solving skills and experience with cloud platforms.",
            "benefits": "Health insurance, 401k, flexible PTO, remote work options",
            "is_remote": True
        },
        {
            "title": "Frontend Developer",
            "company": "StartupXYZ",
            "description": "Join our fast-growing startup as a frontend developer. You'll work on cutting-edge user interfaces and help shape the product direction.",
            "location": "New York, NY",
            "salary_min": 80000,
            "salary_max": 120000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "3+ years of experience with React, TypeScript, and modern CSS. Experience with design systems is a plus.",
            "benefits": "Equity, health insurance, catered meals, learning stipend",
            "is_remote": False
        },
        {
            "title": "Data Scientist",
            "company": "DataCorp",
            "description": "We're seeking a data scientist to help us make data-driven decisions and build machine learning models.",
            "location": "Austin, TX",
            "salary_min": 100000,
            "salary_max": 150000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "PhD in Computer Science, Statistics, or related field. Experience with Python, SQL, and machine learning frameworks.",
            "benefits": "Health insurance, retirement plan, conference attendance, flexible hours",
            "is_remote": True
        },
        {
            "title": "DevOps Engineer",
            "company": "CloudTech Solutions",
            "description": "Help us build and maintain scalable infrastructure for our growing platform.",
            "location": "Seattle, WA",
            "salary_min": 110000,
            "salary_max": 160000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "Experience with AWS, Docker, Kubernetes, and CI/CD pipelines. Strong scripting skills.",
            "benefits": "Stock options, health insurance, unlimited PTO, home office stipend",
            "is_remote": True
        },
        {
            "title": "Product Manager",
            "company": "InnovateCorp",
            "description": "Lead product development and strategy for our flagship product. Work closely with engineering and design teams.",
            "location": "Boston, MA",
            "salary_min": 130000,
            "salary_max": 180000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "5+ years of product management experience in tech. Strong analytical and communication skills.",
            "benefits": "Equity, comprehensive health coverage, professional development budget",
            "is_remote": False
        },
        {
            "title": "UX Designer",
            "company": "DesignStudio",
            "description": "Create beautiful and intuitive user experiences for our web and mobile applications.",
            "location": "Los Angeles, CA",
            "salary_min": 90000,
            "salary_max": 130000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "3+ years of UX design experience. Proficiency in Figma, user research, and design systems.",
            "benefits": "Health insurance, creative workspace, design conference tickets",
            "is_remote": True
        },
        {
            "title": "Marketing Specialist",
            "company": "GrowthCo",
            "description": "Drive marketing campaigns and help grow our user base through digital marketing strategies.",
            "location": "Chicago, IL",
            "salary_min": 60000,
            "salary_max": 90000,
            "job_type": JobTypeEnum.FULL_TIME,
            "requirements": "2+ years of digital marketing experience. Knowledge of SEO, SEM, and social media marketing.",
            "benefits": "Health insurance, marketing tools budget, team retreats",
            "is_remote": False
        },
        {
            "title": "Freelance Web Developer",
            "company": "WebDev Agency",
            "description": "Work on various client projects as a freelance web developer. Flexible schedule and project-based work.",
            "location": "Remote",
            "salary_min": 50,
            "salary_max": 100,
            "job_type": JobTypeEnum.FREELANCE,
            "requirements": "Strong skills in HTML, CSS, JavaScript, and at least one backend framework.",
            "benefits": "Flexible schedule, variety of projects, competitive hourly rates",
            "is_remote": True
        }
    ]
    
    # Add jobs to database
    for job_data in sample_jobs:
        existing_job = db.query(Job).filter(
            Job.title == job_data["title"],
            Job.company == job_data["company"]
        ).first()
        
        if not existing_job:
            job = Job(**job_data)
            db.add(job)
    
    db.commit()
    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed_database()