import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`)
        setPosts(res.data.data)
      } catch (err) { console.error(err) }
      finally { setLoading(false) }
    }
    fetchPosts()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPosts(posts.filter(p => p._id !== id))
    } catch (err) { console.error(err) }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-500">🛡️ Admin Panel</h1>
        <Link to="/" className="text-gray-500 hover:text-blue-500 text-sm">← Back to Feed</Link>
      </nav>

      <div className="max-w-4xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          All Posts ({posts.length})
        </h2>

        {loading && <p className="text-gray-500">Loading...</p>}

        <div className="space-y-4">
          {posts.map(post => (
            <div key={post._id} className="bg-white rounded-xl shadow-md p-6 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                <p className="text-sm text-gray-500">
                  By <span className="font-medium">{post.author?.username}</span>
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  ❤️ {post.likes?.length || 0} • 💬 {post.comments?.length || 0}
                </p>
              </div>
              <div className="flex gap-2">
                <Link to={`/edit/${post._id}`}
                  className="text-xs bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full hover:bg-yellow-200">
                  Edit
                </Link>
                <button onClick={() => handleDelete(post._id)}
                  className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full hover:bg-red-200">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}