from sqlalchemy.orm import Session
from . import models, schemas

def create_visitor(db: Session, visitor: schemas.VisitorCreate):
    db_visitor = models.Visitor(
        ip_address=visitor.ip_address,
        user_agent=visitor.user_agent,
        country=visitor.country,
        device=visitor.device,
        source=visitor.source
    )
    db.add(db_visitor)
    db.commit()
    db.refresh(db_visitor)

    db_page_view = models.PageView(
        url=visitor.page_view.url,
        duration_seconds=visitor.page_view.duration_seconds,
        visitor_id=db_visitor.id
    )
    db.add(db_page_view)
    db.commit()
    db.refresh(db_page_view)

    return db_visitor

def create_goal(db: Session, visitor_id: int, goal: schemas.GoalCreate):
    db_goal = models.Goal(**goal.dict(), visitor_id=visitor_id)
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    return db_goal

def get_visitors(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Visitor).offset(skip).limit(limit).all()

def get_page_views(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.PageView).offset(skip).limit(limit).all()

def get_goals(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Goal).offset(skip).limit(limit).all()

