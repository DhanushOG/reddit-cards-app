import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/reactjs.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch local JSON");
        }
        return response.json();
      })
      .then((data) => {
        const items = data.data.children.map((child) => child.data);
        setPosts(items);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return (
    <div>
      <header>r/reactjs — Posts</header>

      {error && <p style={{ color: "red", textAlign: "center" }}>Error: {error}</p>}

      <div className="grid">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h2>{post.title}</h2>

            {post.selftext_html && (
              <div
                dangerouslySetInnerHTML={{ __html: post.selftext_html }}
                style={{ fontSize: "14px", marginBottom: "10px" }}
              />
            )}

            <a href={post.url} target="_blank" rel="noreferrer">
              View Post →
            </a>
            <p>👍 Score: {post.score}</p>
          </div>
        ))}
      </div>

      
    </div>
  );
}

export default App;
