import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '' })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // ✅ Use FormData to send image + text together
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('content', form.content)
      if (image) formData.append('image', image)

      await axios.post(`${import.meta.env.VITE_API_URL}/posts`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h2 style={styles.title}>Create New Post</h2>
          <Link to="/" style={styles.backBtn}>← Back</Link>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input
              type="text" placeholder="Give your post a title..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={styles.input} required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Content</label>
            <textarea
              placeholder="Write your story..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={6} style={styles.textarea} required
            />
          </div>

          {/* Image Upload */}
          <div style={styles.field}>
            <label style={styles.label}>Image (optional)</label>
            <label style={styles.imageUploadBox}>
              {preview ? (
                <img src={preview} alt="preview" style={styles.previewImg} />
              ) : (
                <div style={styles.uploadPlaceholder}>
                  <span style={styles.uploadIcon}>🖼️</span>
                  <span style={styles.uploadText}>Click to upload image</span>
                  <span style={styles.uploadHint}>JPG, PNG, GIF, WEBP up to 5MB</span>
                </div>
              )}
              <input
                type="file" accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </label>
            {preview && (
              <button
                type="button"
                onClick={() => { setImage(null); setPreview(null) }}
                style={styles.removeImg}
              >
                ✕ Remove image
              </button>
            )}
          </div>

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Publishing...' : '✦ Publish Post'}
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh', background: '#fafaf8',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', padding: '40px 24px',
    fontFamily: "'Georgia', serif",
  },
  card: {
    background: '#fff', borderRadius: '20px',
    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
    padding: '40px', width: '100%', maxWidth: '600px',
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '32px',
  },
  title: { fontSize: '28px', fontWeight: 'bold', color: '#1a1a2e', margin: 0 },
  backBtn: { color: '#888', textDecoration: 'none', fontSize: '14px' },
  error: {
    background: '#fff0f0', border: '1px solid #ffcdd2',
    color: '#c62828', padding: '12px 16px',
    borderRadius: '8px', fontSize: '14px', marginBottom: '20px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '24px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '13px', fontWeight: '700', color: '#444', letterSpacing: '0.5px' },
  input: {
    border: '2px solid #eee', borderRadius: '12px',
    padding: '13px 16px', fontSize: '15px', outline: 'none',
    fontFamily: 'inherit', color: '#1a1a2e',
  },
  textarea: {
    border: '2px solid #eee', borderRadius: '12px',
    padding: '13px 16px', fontSize: '15px', outline: 'none',
    fontFamily: 'inherit', color: '#1a1a2e', resize: 'vertical',
  },
  imageUploadBox: {
    border: '2px dashed #ddd', borderRadius: '12px',
    cursor: 'pointer', overflow: 'hidden', display: 'block',
    minHeight: '160px',
  },
  uploadPlaceholder: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    gap: '8px', padding: '40px', minHeight: '160px',
  },
  uploadIcon: { fontSize: '36px' },
  uploadText: { color: '#555', fontWeight: '600', fontSize: '15px' },
  uploadHint: { color: '#aaa', fontSize: '12px' },
  previewImg: { width: '100%', maxHeight: '300px', objectFit: 'cover', display: 'block' },
  removeImg: {
    background: 'none', border: 'none', color: '#e53935',
    fontSize: '13px', cursor: 'pointer', padding: '4px 0',
  },
  btn: {
    background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
    color: '#fff', border: 'none', borderRadius: '12px',
    padding: '14px', fontSize: '16px', fontWeight: 'bold',
    cursor: 'pointer', letterSpacing: '0.5px',
  },
}