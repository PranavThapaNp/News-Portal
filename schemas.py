from pydantic import BaseModel
from typing import Optional

class ArticleBase(BaseModel):
    title: str
    content: str
    link: Optional[str] = None
    pubDate: Optional[str] = None


class ArticleOut(ArticleBase):
    id: int

    class Config:
        from_attributes = True
        
class RecommendationOut(BaseModel):
    id: int
    title: str
    similarity_score: float
    recency_score: float
    final_score: float