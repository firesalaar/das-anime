const express = require('express');
const cors = require('cors');
const { ANIME } = require('./dist/index.js');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize providers
const zoro = new ANIME.Zoro();
const gogoanime = new ANIME.Gogoanime();

// Routes
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Consumet Anime API - Ready! 🎌',
        endpoints: {
            search: '/api/v1/search?q={query}',
            info: '/api/v1/info/{id}',
            episodes: '/api/v1/episodes/{id}',
            watch: '/api/v1/watch/{episodeId}',
            home: '/api/v1/home',
            trending: '/api/v1/trending'
        }
    });
});

// Search anime
app.get('/api/v1/search', async (req, res) => {
    try {
        const { q, page = 1 } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Query parameter (q) is required'
            });
        }

        console.log(`🔍 Searching for: ${q}`);
        const results = await zoro.search(q, parseInt(page));

        res.json({
            success: true,
            results: results.results || [],
            hasNextPage: results.hasNextPage || false,
            currentPage: parseInt(page)
        });

    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get anime info
app.get('/api/v1/info/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`📋 Getting info for: ${id}`);
        
        const info = await zoro.fetchAnimeInfo(id);
        
        res.json({
            success: true,
            data: info
        });

    } catch (error) {
        console.error('Info error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get episodes
app.get('/api/v1/episodes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`📺 Getting episodes for: ${id}`);
        
        const episodes = await zoro.fetchEpisodes(id);
        
        res.json({
            success: true,
            episodes: episodes || []
        });

    } catch (error) {
        console.error('Episodes error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get streaming links
app.get('/api/v1/watch/:episodeId', async (req, res) => {
    try {
        const { episodeId } = req.params;
        console.log(`▶️ Getting watch links for: ${episodeId}`);
        
        const sources = await zoro.fetchEpisodeSources(episodeId);
        
        res.json({
            success: true,
            sources: sources.sources || [],
            subtitles: sources.subtitles || []
        });

    } catch (error) {
        console.error('Watch error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Home/Popular anime
app.get('/api/v1/home', async (req, res) => {
    try {
        console.log('🏠 Getting home page data...');
        
        // Get popular anime
        const popular = await zoro.search('', 1);
        
        res.json({
            success: true,
            data: {
                popular: popular.results?.slice(0, 12) || [],
                trending: popular.results?.slice(12, 24) || [],
                recent: popular.results?.slice(24, 36) || []
            }
        });

    } catch (error) {
        console.error('Home error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Trending anime
app.get('/api/v1/trending', async (req, res) => {
    try {
        const { page = 1 } = req.query;
        console.log('📈 Getting trending anime...');
        
        const trending = await zoro.search('', parseInt(page));
        
        res.json({
            success: true,
            results: trending.results || [],
            hasNextPage: trending.hasNextPage || false,
            currentPage: parseInt(page)
        });

    } catch (error) {
        console.error('Trending error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Health check
app.get('/ping', (req, res) => {
    res.json({ success: true, message: 'pong', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Consumet Anime API Server running on port ${PORT}`);
    console.log(`📖 API Documentation: http://localhost:${PORT}`);
    console.log(`🔍 Test search: http://localhost:${PORT}/api/v1/search?q=naruto`);
});

module.exports = app;