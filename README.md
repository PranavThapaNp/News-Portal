# 📰 News Recommendation System

A full-stack AI-powered news recommendation system built using **FastAPI (backend)**, **PostgreSQL (database)**, **React (frontend)**, and **TF-IDF + Cosine Similarity (ML recommendation engine)**.

The system recommends similar news articles based on content similarity and recency scoring.

---

## 🚀 Features

- 📡 Live news ingestion (BBC RSS / CSV import)
- 🧠 Content-based recommendation system (TF-IDF + Cosine Similarity)
- ⏱️ Recency-based ranking boost
- 📄 Article listing with pagination
- 🔍 Frontend search filter
- 📌 Recommendation sidebar
- 📖 Full article modal view
- 🌐 REST API using FastAPI
- 💾 PostgreSQL database integration
- ⚡ React frontend with clean UI

---

## 🧠 Recommendation Logic

The system recommends articles using:

### 1. Content Similarity
- TF-IDF Vectorization of:
  - title + content
- Cosine similarity between articles

### 2. Recency Score
recency_score = 1 / (1 + days_old)

### 3. Final Score
final_score = (0.8 * similarity_score) + (0.2 * recency_score)

🏗️ Tech Stack
Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pandas
- Scikit-learn
Frontend
- React (Vite or CRA)
- JavaScript
- Inline CSS styling

⚙️ Backend Setup
1. Install dependencies
pip install fastapi uvicorn sqlalchemy psycopg2 pandas scikit-learn

2. Run server
uvicorn main:app --reload

💻 Frontend Setup
1. Create React app
npx create-react-app news-frontend

2. Run frontend
cd news-frontend
npm start

📌 Notes
Ensure PostgreSQL is running before starting backend
Run load_data.py once to populate database
Recommendation system is content-based (no user tracking yet)

👨‍💻 Author

Built by Pranav as a learning project for:

Machine Learning integration in web apps
Full-stack development
Recommendation systems
