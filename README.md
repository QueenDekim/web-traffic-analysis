# Web Traffic Analysis

This is a full-stack web application for real-time web traffic analysis. It provides a comprehensive dashboard to monitor and analyze visitor activity on a website.

## Features

- **Real-time Traffic Tracking:** Track visitors, page views, and custom goals in real-time.
- **Interactive Dashboard:** A modern and responsive dashboard with interactive charts and tables to visualize analytics data.
- **Visitor Analytics:** Track visitor information including IP address, user agent, country, device, and source.
- **Page View Tracking:** Monitor which pages are being visited and for how long.
- **Goal Tracking:** Define and track custom goals to measure user engagement and conversions.
- **RESTful API:** A robust backend API built with FastAPI to handle data tracking and retrieval.
- **Database Migrations:** Alembic for managing database schema changes.
- **Dockerized:** Fully containerized with Docker and Docker Compose for easy setup and deployment.

## Tech Stack

**Backend:**
- **Python 3.12**
- **FastAPI:** High-performance web framework for building APIs.
- **SQLAlchemy:** SQL toolkit and Object-Relational Mapper (ORM).
- **PostgreSQL:** Open-source relational database.
- **Alembic:** Database migration tool for SQLAlchemy.
- **Uvicorn:** ASGI server for running FastAPI applications.
- **Docker:** Containerization platform.

**Frontend:**
- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Nginx:** High-performance web server and reverse proxy.
- **Chart.js:** For creating interactive charts.
- **Font Awesome:** For icons.

## Project Structure

```
web-traffic-analysis/
├── backend/
│   ├── alembic/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── crud.py         # Database CRUD operations
│   │   ├── database.py     # Database connection and session management
│   │   ├── main.py         # FastAPI application and API endpoints
│   │   ├── models.py       # SQLAlchemy ORM models
│   │   ├── schemas.py      # Pydantic models for data validation
│   │   └── track.js        # Tracking script served by the backend
│   ├── alembic.ini
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── nginx.conf
│   ├── Dockerfile
│   └── static/
│       ├── script.js
│       └── style.css
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Docker and Docker Compose

### Running with Docker

This is the recommended way to run the application.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/QueenDekim/web-traffic-analysis.git
    cd web-traffic-analysis
    ```

2.  **Build and start the services:**
    ```bash
    docker compose up --build
    ```

    This command will build the frontend and backend images, start all containers, and run the database migrations automatically.

3.  **Access the application:**
    - **Frontend Dashboard:** [http://localhost](http://localhost)
    - **API Documentation (Swagger UI):** [http://localhost/api/docs](http://localhost/api/docs)
    - **API Documentation (ReDoc):** [http://localhost/api/redoc](http://localhost/api/redoc)

## Testing the Tracking

To verify that the tracking is working correctly, you can use the included `test.html` file.

1.  Make sure the application is running.
2.  Open [http://localhost/test.html](http://localhost/test.html) in your browser.

This will trigger the tracking script, and you should see a new page view recorded in the main dashboard at [http://localhost](http://localhost).

## Tracking Script Usage

To track visitors on your own website, include the following script tag in your HTML file before the closing `</body>` tag:

```html
<script src="http://localhost/api/track.js"></script> 
<!-- Replace with your actual domain if not using localhost -->
```

The script will automatically track the page view when the page is loaded.

## Database Migrations

When running with Docker, database migrations are applied automatically on startup.

To create a new migration manually, first ensure the containers are running, then execute:

```bash
docker compose exec backend alembic revision --autogenerate -m "Your migration message"
```

The new migration file will be created in the `backend/alembic/versions` directory. The changes will be applied the next time you start the services.

