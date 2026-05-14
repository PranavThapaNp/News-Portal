from fastapi import FastAPI, Depends
from database import engine, SessionLocal
import models
from sqlalchemy.orm import Session
from services.recommendation import get_recommendations
from schemas import ArticleOut, ArticleBase, RecommendationOut
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

def get_db():
    
    db = SessionLocal()
    
    try:
        yield db
        
    finally:
        db.close()

@app.get("/")
def greet():
    return "Welcome to our News Recommendation Portal!!!"

@app.get("/articles", response_model=list[ArticleOut])
def get_all_news(
    page: int =1,
    limit:int = 30,
    db:Session = Depends(get_db)):
    
    offset = (page - 1) * limit
    
    articles = (
        db.query(models.Article)
        .offset(offset)
        .limit(limit)
        .all()
    )
    return articles

@app.get("/articles/{id}",response_model=ArticleOut)
def get_article(id: int, db:Session = Depends(get_db)):
        
        article = db.query(models.Article).filter(models.Article.id == id ).first()
        
        return article

@app.get("/recommend/{id}", response_model=list[RecommendationOut])
def recommend_news(id:int, db: Session = Depends(get_db)):
    
    articles =db.query(models.Article).all()
    
    recommendations = get_recommendations(id, articles)
    
    return recommendations

@app.post("articles", response_model=ArticleOut)
def create_article(article: ArticleBase,db: Session = Depends(get_db)):
    
    new_article = models.Article(
        title = article.title,
        content = article.content,
        link = article.link,
        pubDate = article.pubDate
    )
    
    db.add(new_article)
    db.commit()
    db.refresh(new_article)
    
    return new_article