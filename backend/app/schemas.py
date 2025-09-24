from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional

class PageViewBase(BaseModel):
    url: str
    duration_seconds: int

class PageViewCreate(PageViewBase):
    pass

class PageView(PageViewBase):
    id: int
    visitor_id: int
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)

class GoalBase(BaseModel):
    name: str

class GoalCreate(GoalBase):
    pass

class Goal(GoalBase):
    id: int
    visitor_id: int
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)

class VisitorBase(BaseModel):
    ip_address: str
    user_agent: str
    country: Optional[str] = None
    device: Optional[str] = None
    source: Optional[str] = None

class VisitorCreate(VisitorBase):
    page_view: PageViewCreate

class Visitor(VisitorBase):
    id: int
    timestamp: datetime
    page_views: list[PageView] = []
    goals: list[Goal] = []

    model_config = ConfigDict(from_attributes=True)

