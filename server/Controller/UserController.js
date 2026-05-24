console.log('UserController loaded ✅');

const User = require('../Models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const register = async (req, res) => {
  console.log('Step 1: register function called');
  console.log('Step 2: req.body =', req.body);
  
  try {
    console.log('Step 3: inside try block');
    
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    
    console.log('Step 4: username =', username);
    console.log('Step 5: email =', email);

    if (!username || !email || !password) {
      console.log('Step 6: missing fields');
      return res.status(400).json({ 
        success: false, 
        message: 'All fields required' 
      });
    }

    console.log('Step 7: checking if user exists');
    const exists = await User.findOne({ email });
    
    console.log('Step 8: exists =', exists);
    if (exists) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email already used' 
      });
    }

    console.log('Step 9: creating user');
    const user = await User.create({ username, email, password });
    
    console.log('Step 10: user created =', user._id);

    return res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: { 
        id: user._id, 
        username: user.username, 
        role: user.role 
      },
    });

  } catch (err) {
    console.log('Step ERROR:', err);
    return res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
};

const login = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields required' 
      });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    return res.json({
      success: true,
      token: generateToken(user._id),
      user: { 
        id: user._id, 
        username: user.username, 
        role: user.role 
      },
    });
  } catch (err) {
    console.log('Login ERROR:', err);
    return res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    return res.json({ success: true, data: user });
  } catch (err) {
    console.log('Profile ERROR:', err);
    return res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
};

module.exports = { register, login, getProfile };