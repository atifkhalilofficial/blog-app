import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

export default function UserDashboard() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`)
        const myPosts = res.data.data.filter(p => p.author?._id === user.id)
        setPosts(myPosts)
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
        <h1 className="text-2xl font-bold text-blue-500">📝 BlogApp</h1>
        <Link to="/" className="text-gray-500 hover:text-blue-500 text-sm">← Back to Feed</Link>
      </nav>

      <div className="max-w-3xl mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Posts</h2>
          <Link to="/create" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm">
            + New Post
          </Link>
        </div>

        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && posts.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-xl">You have no posts yet!</p>
            <Link to="/create" className="text-blue-500 hover:underline text-sm mt-2 block">Create your first post</Link>
          </div>
        )}

        <div className="space-y-4">
          {posts.map(post => (
            <div key={post._id} className="bg-white rounded-xl shadow-md p-6 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  ❤️ {post.likes?.length || 0} Likes • 💬 {post.comments?.length || 0} Comments
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(post.createdAt).toLocaleDateString()}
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