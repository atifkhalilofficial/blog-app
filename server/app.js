require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const db = require('./database/db');
const postRoute = require('./routes/postRoute');
const userRoute = require('./routes/userRoute');

const app = express();

// ✅ Auto-create uploads folder if it doesn't exist
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
  console.log('uploads folder created ✅');
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ✅ Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

db();

app.use('/api/posts', postRoute);
app.use('/api/users', userRoute);

app.use((err, req, res, next) => {
  console.error('Global error:', err.message);
  res.status(500).json({
    success: false,
    message: err.message || 'Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));