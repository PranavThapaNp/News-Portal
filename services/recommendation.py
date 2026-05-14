from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re
from datetime import datetime, timezone

def calculate_recency_score(pub_date):
    
    try:
        
        article_date = datetime.strptime(
            pub_date,
            "%a, %d %b %Y %H:%M:%S GMT"
        )
        
        article_date =article_date.replace(
            tzinfo=timezone.utc
        )
        
        now = datetime.now(timezone.utc)
        
        days_old = (now - article_date).days
        
        #newer article gives higher score
        recency_score = 1/ (1 + days_old)
        
        return recency_score
    
    except:
        return 0

def get_recommendations(article_id, articles):
    
    #preprocessing(everything lowercase,removing punctuation, extra spaces)
    
    def clean_text(text):
        text = text.lower()
        text =re.sub(r'[^a-zA-Z0-9\s]','', text)
        
        return text
    
    #title ra content combine garnu
    article_texts =[
        clean_text(f"{article.title} {article.content}")
        for article in articles
    ]
    
    #text -> vector
    vectorizer = TfidfVectorizer(stop_words="english")
    
    tfidf_matrix = vectorizer.fit_transform(article_texts)
    
    #computing similarity matrix
    #similarity_matrix = cosine_similarity(tfidf_matrix)
    
    #find index of selected articles
    article_index = None
    
    for index, article in enumerate(articles):
        
        if article.id == article_id:
            article_index = index
            break
        
    #if article not found
    if article_index is None:
        return []
    
    #similarity scores for one row
    similarity_scores = cosine_similarity(
        tfidf_matrix[article_index],
        tfidf_matrix  
    )[0]
    
    #pair index + score
    similarity_scores = list(enumerate(similarity_scores))
    
    #sort by similarity
    similarity_scores = sorted(
        similarity_scores,
        key=lambda x: x[1],
        reverse=True
    )
    
    #select gareko article present nagarna
    similarity_scores = similarity_scores[1:10]
    
    #get recommended articles
    recommended_articles = []
    
    for index, similarity_score in similarity_scores:
        
        article = articles[index]
        
        recency_score = calculate_recency_score(
            article.pubDate
        )
        
        final_score = (
            similarity_score * 0.8
            + recency_score * 0.2
        )
        
        recommended_articles.append({
            "id": article.id,
            "title": article.title,
            "similarity_score": float(similarity_score),
            "recency_score": float(recency_score),
            "final_score": float(final_score)
        })
        
    recommended_articles = sorted(
        recommended_articles,
        key= lambda x: x["final_score"],
        reverse=True
    )
     
    return recommended_articles