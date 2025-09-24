from fastapi import FastAPI, Depends, HTTPException, Request, APIRouter
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from . import crud, models, schemas
from .database import SessionLocal

app = FastAPI(
    title="Web Traffic Analysis API",
    description="API for tracking and analyzing web traffic.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json"
)

# CORS
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router = APIRouter(prefix="/api")

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@api_router.post("/track/", response_model=schemas.Visitor, tags=["Tracking"])
def track_visitor(visitor: schemas.VisitorCreate, request: Request, db: Session = Depends(get_db)):
    """
    Track a new visitor and their first page view.
    """
    visitor.ip_address = request.client.host
    return crud.create_visitor(db=db, visitor=visitor)

@api_router.post("/track/goal/{visitor_id}", response_model=schemas.Goal, tags=["Tracking"])
def track_goal(visitor_id: int, goal: schemas.GoalCreate, db: Session = Depends(get_db)):
    """
    Track a custom goal for a visitor.
    """
    return crud.create_goal(db=db, visitor_id=visitor_id, goal=goal)

@api_router.get("/analytics/visitors/", response_model=List[schemas.Visitor], tags=["Analytics"])
def get_visitors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Get a list of all visitors.
    """
    visitors = crud.get_visitors(db, skip=skip, limit=limit)
    return visitors

@api_router.get("/analytics/page-views/", response_model=List[schemas.PageView], tags=["Analytics"])
def get_page_views(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Get a list of all page views.
    """
    page_views = crud.get_page_views(db, skip=skip, limit=limit)
    return page_views

@api_router.get("/analytics/goals/", response_model=List[schemas.Goal], tags=["Analytics"])
def get_goals(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Get a list of all goals.
    """
    goals = crud.get_goals(db, skip=skip, limit=limit)
    return goals

@api_router.get("/track.js", tags=["Tracking"])
def track_js():
    """
    Get the JavaScript tracking script.
    """
    return FileResponse("app/track.js")

app.include_router(api_router)

