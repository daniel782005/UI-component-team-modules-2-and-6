const express = require('express');
const cors = require('cors');
const path = require('path');
const commentRoutes = require('./routes/commentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
// Mongoose connection temporarily disabled for in-memory testing
/*
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/ibm_project', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));
*/

// Routes
app.use('/api/tasks/:taskId/comments', commentRoutes);

app.get('/', (req, res) => {
    res.send('API is running (In-Memory Mode)...');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
