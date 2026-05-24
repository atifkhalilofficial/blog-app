import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Post() {
  const [posts, setPosts] = useState([]);
  const [comment, setComment] = useState({});
  const [loading, setLoading] = useState(true);
  const [openComments, setOpenComments] = useState({});
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`);
      setPosts(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLike = async (postId) => {
    if (!token) return navigate("/login");
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/posts/${postId}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId) => {
    if (!token) return navigate("/login");
    if (!comment[postId]?.trim()) return;
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/posts/${postId}/comment`,
        { text: comment[postId] },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setComment({ ...comment, [postId]: "" });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (postId, commentId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/posts/${postId}/comment/${commentId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const toggleComments = (postId) => {
    setOpenComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const isLiked = (post) => post.likes?.includes(user?.id);

  if (loading)
    return (
      <div style={styles.loadingPage}>
        <div style={styles.loadingSpinner}>✦</div>
        <p style={styles.loadingText}>Loading stories...</p>
      </div>
    );

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <div style={styles.navBrand}>
          <span style={styles.brandIcon}>✦</span>
          <span style={styles.brandName}>Inkwell</span>
        </div>
        <div style={styles.navRight}>
          {user ? (
            <>
              <span style={styles.greeting}>Hi, {user.username}!</span>
              <Link to="/create" style={styles.btnPrimary}>
                + New Post
              </Link>
              <Link to="/dashboard" style={styles.navLink}>
                Dashboard
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" style={styles.adminLink}>
                  Admin
                </Link>
              )}
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.navLink}>
                Sign In
              </Link>
              <Link to="/register" style={styles.btnPrimary}>
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Latest Stories</h1>
        <p style={styles.heroSub}>{posts.length} posts from the community</p>
      </div>

      {/* Posts */}
      <div style={styles.feed}>
        {posts.length === 0 && (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>✦</div>
            <h3 style={styles.emptyTitle}>No stories yet</h3>
            <p style={styles.emptyText}>Be the first to share something!</p>
            {user && (
              <Link to="/create" style={styles.btnPrimary}>
                Write First Post
              </Link>
            )}
          </div>
        )}

        {posts.map((post) => (
          <article key={post._id} style={styles.card}>
            {/* Card Header */}
            <div style={styles.cardHeader}>
              <div style={styles.avatar}>
                {post.author?.username?.[0]?.toUpperCase()}
              </div>
              <div style={styles.authorInfo}>
                <span style={styles.authorName}>{post.author?.username}</span>
                <span style={styles.postDate}>
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              {user &&
                (user.id === post.author?._id || user.role === "admin") && (
                  <div style={styles.actions}>
                    <Link to={`/edit/${post._id}`} style={styles.editBtn}>
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeletePost(post._id)}
                      style={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </div>
                )}
            </div>

            {/* Content */}
            <div style={styles.cardBody}>
              <h2 style={styles.postTitle}>{post.title}</h2>

              {/* ✅ Show image if exists */}
              {post.image && (
                <img
                  src={`http://localhost:5000${post.image}`}
                  alt={post.title}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                  style={styles.postImage}
                />
              )}

              <p style={styles.postContent}>{post.content}</p>
            </div>

            {/* Footer */}
            <div style={styles.cardFooter}>
              <button
                onClick={() => handleLike(post._id)}
                style={{
                  ...styles.likeBtn,
                  background: isLiked(post) ? "#fff0f0" : "#f8f8f8",
                  color: isLiked(post) ? "#e53935" : "#888",
                  border: isLiked(post)
                    ? "1.5px solid #ffcdd2"
                    : "1.5px solid #e8e8e8",
                }}
              >
                {isLiked(post) ? "❤️" : "🤍"} {post.likes?.length || 0}
              </button>

              <button
                onClick={() => toggleComments(post._id)}
                style={styles.commentToggleBtn}
              >
                💬 {post.comments?.length || 0} Comments
              </button>
            </div>

            {/* Comments Section */}
            {openComments[post._id] && (
              <div style={styles.commentsSection}>
                <div style={styles.commentsList}>
                  {post.comments?.length === 0 && (
                    <p style={styles.noComments}>
                      No comments yet. Be the first!
                    </p>
                  )}
                  {post.comments?.map((c) => (
                    <div key={c._id} style={styles.commentItem}>
                      <div style={styles.commentAvatar}>
                        {c.user?.username?.[0]?.toUpperCase()}
                      </div>
                      <div style={styles.commentContent}>
                        <span style={styles.commentAuthor}>
                          {c.user?.username}
                        </span>
                        <p style={styles.commentText}>{c.text}</p>
                      </div>
                      {user &&
                        (user.id === c.user?._id || user.role === "admin") && (
                          <button
                            onClick={() => handleDeleteComment(post._id, c._id)}
                            style={styles.deleteCommentBtn}
                          >
                            ✕
                          </button>
                        )}
                    </div>
                  ))}
                </div>

                {user && (
                  <div style={styles.commentInputRow}>
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={comment[post._id] || ""}
                      onChange={(e) =>
                        setComment({ ...comment, [post._id]: e.target.value })
                      }
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleComment(post._id)
                      }
                      style={styles.commentInput}
                    />
                    <button
                      onClick={() => handleComment(post._id)}
                      style={styles.commentSubmitBtn}
                    >
                      Post
                    </button>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#fafaf8",
    fontFamily: "'Georgia', serif",
  },
  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#fafaf8",
  },
  loadingSpinner: {
    fontSize: "48px",
    color: "#e2b96f",
    animation: "spin 2s linear infinite",
  },
  loadingText: { color: "#888", marginTop: "16px", fontSize: "16px" },

  // Navbar
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 48px",
    background: "#fff",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
  },
  navBrand: { display: "flex", alignItems: "center", gap: "8px" },
  brandIcon: { color: "#e2b96f", fontSize: "20px" },
  brandName: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#1a1a2e",
    letterSpacing: "2px",
  },
  navRight: { display: "flex", alignItems: "center", gap: "20px" },
  greeting: { color: "#666", fontSize: "14px" },
  navLink: {
    color: "#555",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
  },
  adminLink: {
    color: "#e53935",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
    color: "#fff",
    textDecoration: "none",
    padding: "8px 20px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  },
  logoutBtn: {
    background: "none",
    border: "1px solid #ddd",
    color: "#888",
    padding: "7px 16px",
    borderRadius: "8px",
    fontSize: "13px",
    cursor: "pointer",
  },

  // Hero
  hero: {
    textAlign: "center",
    padding: "60px 48px 40px",
    borderBottom: "1px solid #eee",
  },
  heroTitle: {
    fontSize: "42px",
    fontWeight: "bold",
    color: "#1a1a2e",
    margin: "0 0 8px 0",
  },
  heroSub: { color: "#aaa", fontSize: "15px", margin: 0, letterSpacing: "1px" },

  // Feed
  feed: { maxWidth: "680px", margin: "0 auto", padding: "40px 24px" },

  // Empty
  empty: {
    textAlign: "center",
    padding: "80px 0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
  },
  emptyIcon: { fontSize: "48px", color: "#e2b96f" },
  emptyTitle: { fontSize: "24px", color: "#1a1a2e", margin: 0 },
  emptyText: { color: "#aaa", margin: 0 },

  // Card
  card: {
    background: "#fff",
    borderRadius: "16px",
    marginBottom: "28px",
    boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
    overflow: "hidden",
    border: "1px solid #f0f0f0",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "20px 24px 0",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
    color: "#e2b96f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "16px",
    flexShrink: 0,
  },
  authorInfo: { flex: 1, display: "flex", flexDirection: "column", gap: "2px" },
  authorName: { fontWeight: "700", color: "#1a1a2e", fontSize: "15px" },
  postDate: { color: "#aaa", fontSize: "12px" },
  actions: { display: "flex", gap: "8px" },
  editBtn: {
    background: "#fff8e1",
    color: "#f59e0b",
    border: "1px solid #fde68a",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    textDecoration: "none",
    fontWeight: "600",
  },
  deleteBtn: {
    background: "#fff0f0",
    color: "#e53935",
    border: "1px solid #ffcdd2",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
  },

  cardBody: { padding: "16px 24px" },
  postTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#1a1a2e",
    margin: "0 0 10px 0",
  },

  // ✅ ADD THIS
  postImage: {
    width: "100%",
    maxHeight: "400px",
    objectFit: "cover",
    borderRadius: "12px",
    margin: "12px 0",
    display: "block",
  },

  // This line was already there
  postContent: { color: "#555", lineHeight: 1.75, margin: 0, fontSize: "15px" },

  cardFooter: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 24px",
    borderTop: "1px solid #f5f5f5",
  },
  likeBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 16px",
    borderRadius: "20px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  commentToggleBtn: {
    background: "none",
    border: "none",
    color: "#888",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "500",
  },

  // Comments
  commentsSection: {
    borderTop: "1px solid #f5f5f5",
    padding: "16px 24px",
    background: "#fafaf8",
  },
  commentsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "16px",
  },
  noComments: {
    color: "#bbb",
    fontSize: "13px",
    textAlign: "center",
    margin: "8px 0",
  },
  commentItem: { display: "flex", alignItems: "flex-start", gap: "10px" },
  commentAvatar: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    flexShrink: 0,
    background: "#e8eaf6",
    color: "#3949ab",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "bold",
  },
  commentContent: { flex: 1 },
  commentAuthor: {
    fontWeight: "700",
    color: "#1a1a2e",
    fontSize: "13px",
    marginRight: "8px",
  },
  commentText: {
    color: "#555",
    fontSize: "14px",
    margin: "2px 0 0 0",
    lineHeight: 1.5,
  },
  deleteCommentBtn: {
    background: "none",
    border: "none",
    color: "#ccc",
    cursor: "pointer",
    fontSize: "12px",
    padding: "2px 6px",
  },
  commentInputRow: { display: "flex", gap: "10px" },
  commentInput: {
    flex: 1,
    border: "1.5px solid #e8e8e8",
    borderRadius: "24px",
    padding: "9px 16px",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
    fontFamily: "inherit",
  },
  commentSubmitBtn: {
    background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
    color: "#fff",
    border: "none",
    borderRadius: "24px",
    padding: "9px 20px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "600",
  },
};
