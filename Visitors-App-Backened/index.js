const express = require('express');
const dotenv = require('dotenv');
const db = require('./db');
const cors = require('cors');   

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // Allow localhost on any port during development
    if (origin.match(/^http:\/\/localhost:\d+$/) || origin.match(/^http:\/\/127\.0\.0\.1:\d+$/)) {
      return callback(null, true);
    }
    
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'Access-Control-Request-Method', 'Access-Control-Request-Headers']
})); 

// Test route
app.get('/', (req, res) => {
    res.send('Visitor App Backend is running');
});

// Routes should be attached **before** listen
const staffRoutes = require('./routes/staff');
app.use('/api/staff', staffRoutes);

const visitorRoutes = require('./routes/visitor');
app.use('/api/visitors', visitorRoutes);

// Start server (this goes LAST)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
