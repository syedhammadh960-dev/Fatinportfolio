const express = require('express');
const cors = require('cors');
const app = express();

// Import API routes
const personalInfo = require('./personal-info');
const about = require('./about');
const skills = require('./skills');
const projects = require('./projects');
const experience = require('./experience');
const contact = require('./contact');

// Middleware
app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// API routes
app.get('/api/personal-info', personalInfo);
app.post('/api/personal-info', personalInfo);
app.get('/api/about', about);
app.get('/api/skills', skills);
app.get('/api/projects', projects);
app.get('/api/experience', experience);
app.get('/api/contact', contact);

// Health check endpoint
app.get('/api/health', (req, res) => {
    console.log('Health check requested');
    res.status(200).json({ 
        status: 'OK', 
        message: 'API is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Portfolio API Server',
        endpoints: [
            '/api/health',
            '/api/personal-info',
            '/api/about',
            '/api/skills',
            '/api/projects',
            '/api/experience',
            '/api/contact'
        ]
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('API Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('===================================');
    console.log('🚀 API Server Started Successfully');
    console.log(`📡 Port: ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log('📋 Available Endpoints:');
    console.log(`   http://localhost:${PORT}/api/health`);
    console.log(`   http://localhost:${PORT}/api/personal-info`);
    console.log(`   http://localhost:${PORT}/api/about`);
    console.log(`   http://localhost:${PORT}/api/skills`);
    console.log(`   http://localhost:${PORT}/api/projects`);
    console.log(`   http://localhost:${PORT}/api/experience`);
    console.log(`   http://localhost:${PORT}/api/contact`);
    console.log('===================================');
});

// Export for Vercel
module.exports = app;