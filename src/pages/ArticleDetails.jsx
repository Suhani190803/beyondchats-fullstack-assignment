import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ArticleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/articles/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setArticle(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading article...</p>;
  }

  if (!article) {
    return <p style={{ padding: "20px" }}>Article not found.</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "6px 12px",
          cursor: "pointer",
        }}
      >
        ⬅ Back
      </button>

      {/* Title */}
      <h1 style={{ marginBottom: "10px" }}>{article.title}</h1>

      {/* Article Type */}
      <p style={{ color: "#555", marginBottom: "20px" }}>
        <strong>Type:</strong>{" "}
        {article.isUpdated ? "Updated Article" : "Original Article"}
      </p>

      {/* Content */}
      <p style={{ lineHeight: "1.7", whiteSpace: "pre-line" }}>
        {article.content}
      </p>

      {/* References (ONLY for Updated Articles) */}
      {article.isUpdated && article.references?.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>References</h3>
          <ul>
            {article.references.map((ref, index) => (
              <li key={index}>
                <a href={ref} target="_blank" rel="noreferrer">
                  {ref}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ArticleDetails;
