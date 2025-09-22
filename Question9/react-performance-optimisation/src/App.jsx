import React, { useState, useEffect, useCallback, useMemo } from "react";

const Post = React.memo(function Post({ id, title, body, verifyPost, onToggleVerify }) {
  // useMemo ensures background color doesn't change on every re-render
  const bgColor = useMemo(() => {
    return `hsl(${Math.random() * 360}, 70%, 60%)`;
  }, [id]);

  return (
    <div style={{ backgroundColor: bgColor, margin: "10px", padding: "10px" }}>
      <h3>{title}</h3>
      <p>{body}</p>
      <button onClick={() => onToggleVerify(id)}>
        {verifyPost ? "Verified" : "Verify"}
      </button>
    </div>
  );
});

export default function App() {
  const [timer, setTimer] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const addPost = useCallback(() => {
    if (!title || !body) return;
    setPosts((prev) => [
      ...prev,
      { id: Date.now(), title, body, verifyPost: false },
    ]);
    setTitle("");
    setBody("");
  }, [title, body]);

  const toggleVerify = useCallback((id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, verifyPost: !post.verifyPost } : post
      )
    );
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>After Optimisation</h2>
      <p>Timer: {timer}</p>
      <input
        placeholder="Enter post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <input
        placeholder="Enter post body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />
      <button onClick={addPost}>Add Post</button>
      <h2>Posts</h2>
      {posts.map((post) => (
        <Post key={post.id} {...post} onToggleVerify={toggleVerify} />
      ))}
    </div>
  );
}
