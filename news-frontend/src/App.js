import { useEffect, useState } from "react";

function App() {

  const [articles, setArticles] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const [page, setPage] = useState(1);

  // Fetch articles
  useEffect(() => {

    fetch(`http://127.0.0.1:8000/articles?page=${page}&limit=30`)
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.log(err));

  }, [page]);

  // Fetch recommendations
  const getRecommendations = (articleId, articleTitle) => {

    setSelectedArticle(articleTitle);

    fetch(`http://127.0.0.1:8000/recommend/${articleId}`)
      .then(res => res.json())
      .then(data => setRecommendations(data))
      .catch(err => console.log(err));
  };

  // Fetch full article
  const getArticle = (articleId) => {

    fetch(`http://127.0.0.1:8000/articles/${articleId}`)
      .then(res => res.json())
      .then(data => setSelectedArticle(data))
      .catch(err => console.log(err));
  };

  return (

    <div style={styles.container}>

      <h1 style={styles.heading}>
        📰 News Recommendation Portal
      </h1>

      <div style={styles.layout}>

        {/* LEFT SIDE */}

        <div style={styles.newsSection}>

          <div style={styles.grid}>

            {articles.map(article => (

              <div
                key={article.id}
                style={styles.card}
              >

                <h2 style={styles.title}>
                  {article.title}
                </h2>

                <p style={styles.content}>
                  {article.content?.slice(0, 120)}...
                </p>

                <div style={styles.buttonGroup}>

                  <button
                    style={styles.readButton}
                    onClick={() => getArticle(article.id)}
                  >
                    Read More
                  </button>

                  <button
                    style={styles.recButton}
                    onClick={() =>
                      getRecommendations(article.id, article.title)
                    }
                  >
                    Recommend
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Pagination */}

          <div style={styles.pagination}>

            <button
              style={styles.button}
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>

            <span>
              Page {page}
            </span>

            <button
              style={styles.button}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>

          </div>

        </div>

        {/* RIGHT SIDEBAR */}

        <div style={styles.sidebar}>

          <h2>🔥 Recommendations</h2>

          {recommendations.length === 0 ? (

            <p>No recommendations yet.</p>

          ) : (

            recommendations.map(item => (

              <div
                key={item.id}
                style={styles.recommendationCard}
              >

                <h4>{item.title}</h4>

                <p>
                  Similarity:
                  {" "}
                  {item.similarity_score.toFixed(2)}
                </p>

                <button
                  style={styles.sidebarReadButton}
                  onClick={() => getArticle(item.id)}
                >
                  Read More
                </button>

              </div>

            ))

          )}

        </div>

      </div>

      {/* ARTICLE MODAL */}

      {selectedArticle && selectedArticle.content && (

        <div style={styles.overlay}>

          <div style={styles.modal}>

            <button
              style={styles.closeButton}
              onClick={() => setSelectedArticle(null)}
            >
              ✕
            </button>

            <h2>{selectedArticle.title}</h2>

            <p style={styles.modalContent}>
              {selectedArticle.content}
            </p>

            <a
              href={selectedArticle.link}
              target="_blank"
              rel="noreferrer"
              style={styles.articleLink}
            >
              Read Original Article
            </a>

          </div>

        </div>

      )}

    </div>
  );
}

const styles = {

  container: {
    padding: "20px",
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px"
  },

  layout: {
    display: "flex",
    gap: "20px"
  },

  newsSection: {
    flex: 3
  },

  sidebar: {
    flex: 1,
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    height: "fit-content",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  title: {
    fontSize: "18px"
  },

  content: {
    color: "#555"
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "15px"
  },

  recButton: {
    border: "none",
    padding: "8px 12px",
    backgroundColor: "#111827",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  readButton: {
    border: "none",
    padding: "8px 12px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  sidebarReadButton: {
    border: "none",
    padding: "7px 10px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },

  recommendationCard: {
    borderBottom: "1px solid #ddd",
    paddingBottom: "12px",
    marginBottom: "12px"
  },

  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px"
  },

  button: {
    padding: "10px 18px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  },

  modal: {
    backgroundColor: "white",
    width: "70%",
    maxHeight: "80vh",
    overflowY: "auto",
    padding: "30px",
    borderRadius: "12px",
    position: "relative"
  },

  closeButton: {
    position: "absolute",
    top: "15px",
    right: "15px",
    border: "none",
    backgroundColor: "red",
    color: "white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  modalContent: {
    lineHeight: "1.7",
    marginTop: "20px",
    color: "#444"
  },

  articleLink: {
    display: "inline-block",
    marginTop: "20px",
    textDecoration: "none",
    color: "#2563eb",
    fontWeight: "bold"
  }

};

export default App;