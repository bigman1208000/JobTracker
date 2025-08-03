from sqlalchemy import text
from database import engine, Base
from models import Job, Application

def recreate_tables():
    """Drop and recreate all tables with new constraints"""
    with engine.connect() as conn:
        # Drop all tables
        conn.execute(text("DROP TABLE IF EXISTS applications CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS jobs CASCADE"))
        conn.commit()
    
    # Create all tables with new constraints
    Base.metadata.create_all(bind=engine)
    print("Tables recreated successfully!")

if __name__ == "__main__":
    recreate_tables() 