import { useEffect, useState } from "react";
import { getArticles } from "../services/api";
import { useNavigate } from "react-router-dom";

function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getArticles()
      .then((res) => {
        setArticles(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API ERROR 👉", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading articles...</h2>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ marginBottom: "20px" }}>Articles</h1>

      {articles.length === 0 && <p>No articles found.</p>}

      {articles.map((article) => (
        <div
          key={article._id}
          onClick={() => navigate(`/articles/${article._id}`)}
          style={{
            border: "1px solid #ddd",
            marginBottom: "15px",
            padding: "15px",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: "#fafafa",
          }}
        >
          <h3 style={{ marginBottom: "8px" }}>{article.title}</h3>

          <p style={{ fontSize: "14px", color: "#555" }}>
            <strong>Type:</strong>{" "}
            {article.isUpdated ? "Updated Article" : "Original Article"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Articles;
