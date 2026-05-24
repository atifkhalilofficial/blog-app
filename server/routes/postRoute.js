const express = require('express');
const router = express.Router();
const {
  getAllPosts, getPost, createPost, updatePost,
  deletePost, likePost, addComment, deleteComment
} = require('../Controller/PostController');
const { protect } = require('../Middleware/check');
const upload = require('../Middleware/upload');

router.get('/',           getAllPosts);
router.get('/:id',        getPost);
router.post('/',          protect, upload.single('image'), createPost);  // ✅ upload must be here
router.put('/:id',        protect, upload.single('image'), updatePost);  // ✅
router.delete('/:id',     protect, deletePost);
router.put('/:id/like',   protect, likePost);
router.post('/:id/comment',              protect, addComment);
router.delete('/:id/comment/:commentId', protect, deleteComment);

module.exports = router;