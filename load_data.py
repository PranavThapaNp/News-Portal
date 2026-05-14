import pandas as pd
from database import SessionLocal
from models import Article

db = SessionLocal()

df = pd.read_csv("data/bbc_news.csv")

print(df.columns)

df = df.dropna(subset=["title", "description"])

for _, row in df.iterrows():
    
    article = Article(
        
        title=row["title"],
        content=row["description"],
        guid=row["guid"],
        link=row["link"],
        pubDate=row["pubDate"]
    )
    
    db.add(article)

db.commit()

db.close()

print("Data inserted successfully.")