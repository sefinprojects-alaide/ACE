from datetime import datetime
from pydantic import BaseModel


class SessionCreate(BaseModel):
    data: str


class SessionUpdate(BaseModel):
    data: str


class SessionListItem(BaseModel):
    id: str
    client_name: str
    status: str
    created_at: datetime
    updated_at: datetime


class SessionDetail(BaseModel):
    id: str
    status: str
    created_at: datetime
    updated_at: datetime
    data: str
