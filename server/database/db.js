// server/database/db.js
const mongoose = require('mongoose');

const db = async () => {
  try {
    console.log('Connecting to:', process.env.MONGO_URI); // 👈 add this to debug
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected ✅');
  } catch (error) {
    console.error('DB Connection Failed ', error.message);
    process.exit(1);
  }
};

module.exports = db;