from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class Visitor(Base):
    __tablename__ = "visitors"

    id = Column(Integer, primary_key=True, index=True)
    ip_address = Column(String, index=True)
    user_agent = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    country = Column(String)
    device = Column(String)
    source = Column(String)

    page_views = relationship("PageView", back_populates="visitor")
    goals = relationship("Goal", back_populates="visitor")

class PageView(Base):
    __tablename__ = "page_views"

    id = Column(Integer, primary_key=True, index=True)
    visitor_id = Column(Integer, ForeignKey("visitors.id"))
    url = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    duration_seconds = Column(Integer)

    visitor = relationship("Visitor", back_populates="page_views")

class Goal(Base):
    __tablename__ = "goals"

    id = Column(Integer, primary_key=True, index=True)
    visitor_id = Column(Integer, ForeignKey("visitors.id"))
    name = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

    visitor = relationship("Visitor", back_populates="goals")

