# JobTracker - Full Stack Job Board Application

A comprehensive job board application built with FastAPI backend and React frontend, featuring job posting, searching, and application management.

## Features

### Backend API (`/backend`)
- **Jobs Management**: CRUD operations for job postings
- **Applications Management**: Handle job applications with status tracking
- **Search & Filtering**: Advanced search with multiple filters
- **Data Validation**: Robust input validation and error handling
- **PostgreSQL Database**: Scalable database with SQLAlchemy ORM

### Frontend Web Application (`/src`)
- **Job Listings**: Browse jobs with search and filters
- **Job Details**: Detailed job view with application modal
- **Application Management**: View and track job applications
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: React Query for efficient data management

## Tech Stack

- **Backend**: Python, FastAPI, SQLAlchemy, PostgreSQL
- **Frontend**: React, TypeScript, Tailwind CSS, React Query
- **Database**: PostgreSQL with Alembic migrations
- **State Management**: React Query for server state
- **Styling**: Tailwind CSS with responsive design

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL 12+

### Backend Setup

1. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Set up PostgreSQL database**:
   ```sql
   CREATE DATABASE jobtracker;
   ```

4. **Run database migrations**:
   ```bash
   cd backend
   python seed_data.py  # Creates tables and seeds sample data
   ```

5. **Start the backend server**:
   ```bash
   cd backend
   python main.py
   ```
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

2. **Install additional required packages**:
   ```bash
   npm install @tanstack/react-query react-router-dom react-hot-toast axios
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## API Endpoints

### Jobs
- `GET /api/jobs` - List jobs with optional filters
- `GET /api/jobs/{id}` - Get job details
- `POST /api/jobs` - Create new job
- `PUT /api/jobs/{id}` - Update job
- `DELETE /api/jobs/{id}` - Delete job

### Applications
- `GET /api/applications` - List applications with filters
- `GET /api/applications/{id}` - Get application details
- `POST /api/applications` - Submit application
- `PUT /api/applications/{id}` - Update application status

## Database Schema

### Jobs Table
- `id` (Primary Key)
- `title` (Job title)
- `company` (Company name)
- `description` (Job description)
- `location` (Job location)
- `salary_min/max` (Salary range)
- `job_type` (Full-time, Part-time, etc.)
- `requirements` (Job requirements)
- `benefits` (Company benefits)
- `is_remote` (Remote work flag)
- `is_active` (Active status)
- `posted_date/updated_date` (Timestamps)

### Applications Table
- `id` (Primary Key)
- `job_id` (Foreign Key to Jobs)
- `candidate_name` (Applicant name)
- `candidate_email` (Applicant email)
- `candidate_phone` (Applicant phone)
- `resume_url` (Resume link)
- `cover_letter` (Cover letter text)
- `status` (Application status)
- `applied_date/updated_date` (Timestamps)

## Key Features Implemented

### 1. Advanced Search & Filtering
- Text search across job titles, descriptions, and companies
- Location-based filtering
- Salary range filtering
- Job type filtering (Full-time, Part-time, Contract, etc.)
- Company-specific filtering

### 2. Application Management
- Submit applications with candidate details
- Track application status (Pending, Reviewing, Interviewed, etc.)
- View all applications with filtering capabilities
- Application status updates

### 3. Responsive Design
- Mobile-first design approach
- Responsive grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

### 4. Data Validation & Error Handling
- Frontend form validation
- Backend Pydantic models for data validation
- Comprehensive error handling with user-friendly messages
- Loading states and error boundaries

### 5. Performance Optimization
- React Query for efficient data fetching and caching
- Optimistic updates for better UX
- Lazy loading and pagination support
- Efficient database queries with proper indexing

## Development Notes

### Code Organization
- **Backend**: Modular structure with separate files for models, schemas, CRUD operations
- **Frontend**: Component-based architecture with hooks and context
- **Styling**: Utility-first CSS with Tailwind
- **State Management**: React Query for server state, local state for UI

### Security Considerations
- Input validation on both frontend and backend
- SQL injection prevention with SQLAlchemy ORM
- CORS configuration for cross-origin requests
- Environment variable management for sensitive data

### Testing Strategy
- API endpoint testing with FastAPI TestClient
- Frontend component testing setup ready
- Database transaction rollback for test isolation
- Automated testing pipeline ready for CI/CD

## Future Enhancements

### Authentication & Authorization
- User registration and login
- Role-based access control (Job seekers vs Employers)
- JWT token-based authentication

### Advanced Features
- Email notifications for applications
- Real-time chat between employers and candidates
- Resume parsing and skill matching
- Company profiles and reviews

### External Integrations
- Job aggregation from external boards (Indeed, LinkedIn)
- Payment processing for premium job postings
- Social media login integration
- Email service integration

### Performance & Scaling
- Redis caching layer
- Database read replicas
- CDN for static assets
- Kubernetes deployment configuration

## Deployment

### Docker Setup
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Production Considerations
- Environment-specific configuration
- Database connection pooling
- Load balancing setup
- SSL certificate configuration
- Monitoring and logging setup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.