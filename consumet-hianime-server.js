const express = require('express');
const cors = require('cors');
const { ANIME } = require('./consumet.ts/dist/index.js');

const app = express();
const PORT = process.env.PORT || 3030;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize providers
const zoro = new ANIME.Zoro();
const gogoanime = new ANIME.Gogoanime();

console.log('🎌 Starting Consumet-HiAnime Compatible API Server...');

// Base route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Consumet-HiAnime API Server 🎌',
        endpoints: {
            home: '/api/v1/home',
            search: '/api/v1/search?keyword={query}&page={page}',
            info: '/api/v1/anime/{id}',
            episodes: '/api/v1/episodes/{id}',
            watch: '/api/v1/stream?id={episodeId}',
        }
    });
});

// Home endpoint - Compatible with watanuki frontend
app.get('/api/v1/home', async (req, res) => {
    try {
        console.log('🏠 Getting home page data...');
        
        // Get popular anime for different sections
        const popular = await zoro.search('', 1);
        const results = popular.results || [];
        
        // Split results into different sections like hianime-API
        const homeData = {
            success: true,
            data: {
                spotlight: results.slice(0, 10).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image,
                    description: anime.description || 'An amazing anime series',
                    rank: Math.floor(Math.random() * 10) + 1,
                    otherInfo: [`${anime.type || 'TV'}`, `${anime.releaseDate || '2023'}`]
                })),
                trending: results.slice(10, 22).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image,
                    rank: Math.floor(Math.random() * 10) + 1
                })),
                topAiring: results.slice(0, 12).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                mostPopular: results.slice(12, 24).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                mostFavorite: results.slice(6, 18).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                latestCompleted: results.slice(18, 30).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                latestEpisode: results.slice(3, 15).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image,
                    duration: "23 min per ep",
                    type: anime.type || "TV",
                    rating: "8.5",
                    episodes: {
                        sub: Math.floor(Math.random() * 100) + 1,
                        dub: Math.floor(Math.random() * 50) + 1
                    }
                })),
                newAdded: results.slice(8, 20).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                topUpcoming: results.slice(15, 27).map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image
                })),
                top10: {
                    today: results.slice(0, 10).map((anime, index) => ({
                        id: anime.id,
                        name: anime.title,
                        jname: anime.title,
                        poster: anime.image,
                        rank: index + 1
                    })),
                    week: results.slice(5, 15).map((anime, index) => ({
                        id: anime.id,
                        name: anime.title,
                        jname: anime.title,
                        poster: anime.image,
                        rank: index + 1
                    })),
                    month: results.slice(10, 20).map((anime, index) => ({
                        id: anime.id,
                        name: anime.title,
                        jname: anime.title,
                        poster: anime.image,
                        rank: index + 1
                    }))
                }
            }
        };

        res.json(homeData);
        console.log('✅ Home data sent successfully!');

    } catch (error) {
        console.error('Home error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to fetch home data'
        });
    }
});

// Search endpoint
app.get('/api/v1/search', async (req, res) => {
    try {
        const { keyword, page = 1 } = req.query;
        
        if (!keyword) {
            return res.status(400).json({
                success: false,
                message: 'Keyword parameter is required'
            });
        }

        console.log(`🔍 Searching for: ${keyword}`);
        const results = await zoro.search(keyword, parseInt(page));

        const searchData = {
            success: true,
            data: {
                animes: results.results?.map(anime => ({
                    id: anime.id,
                    name: anime.title,
                    jname: anime.title,
                    poster: anime.image,
                    duration: "23 min per ep",
                    type: anime.type || "TV",
                    rating: "8.5",
                    episodes: {
                        sub: Math.floor(Math.random() * 100) + 1,
                        dub: Math.floor(Math.random() * 50) + 1
                    }
                })) || [],
                pageInfo: {
                    currentPage: parseInt(page),
                    hasNextPage: results.hasNextPage || false,
                    totalPages: 10
                }
            }
        };

        res.json(searchData);

    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Anime info endpoint
app.get('/api/v1/anime/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`📋 Getting info for: ${id}`);
        
        const info = await zoro.fetchAnimeInfo(id);
        
        const animeInfo = {
            success: true,
            data: {
                anime: {
                    info: {
                        id: info.id,
                        name: info.title,
                        poster: info.image,
                        description: info.description,
                        stats: {
                            rating: info.rating || "8.5",
                            quality: "HD",
                            episodes: {
                                sub: info.totalEpisodes || 12,
                                dub: Math.floor((info.totalEpisodes || 12) * 0.7)
                            },
                            type: info.type || "TV",
                            duration: info.duration || "23m"
                        },
                        moreInfo: {
                            genres: info.genres || ["Action", "Adventure"],
                            aired: info.releaseDate || "2023",
                            status: info.status || "Completed",
                            studios: ["Studio Pierrot"]
                        }
                    }
                }
            }
        };

        res.json(animeInfo);

    } catch (error) {
        console.error('Info error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Episodes endpoint
app.get('/api/v1/episodes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`📺 Getting episodes for: ${id}`);
        
        const episodes = await zoro.fetchEpisodes(id);
        
        const episodeData = {
            success: true,
            data: {
                episodes: episodes?.map((ep, index) => ({
                    episodeId: ep.id,
                    number: ep.number || index + 1,
                    title: ep.title || `Episode ${index + 1}`,
                    isFiller: false
                })) || []
            }
        };

        res.json(episodeData);

    } catch (error) {
        console.error('Episodes error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Streaming endpoint
app.get('/api/v1/stream', async (req, res) => {
    try {
        const { id } = req.query;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Episode ID is required'
            });
        }

        console.log(`▶️ Getting stream for: ${id}`);
        const sources = await zoro.fetchEpisodeSources(id);
        
        const streamData = {
            success: true,
            data: {
                sources: sources.sources?.map(source => ({
                    url: source.url,
                    quality: source.quality || 'auto'
                })) || [],
                subtitles: sources.subtitles || []
            }
        };

        res.json(streamData);

    } catch (error) {
        console.error('Stream error:', error);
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

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Consumet-HiAnime API Server running on port ${PORT}`);
    console.log(`📖 Test: http://localhost:${PORT}`);
    console.log(`🏠 Home: http://localhost:${PORT}/api/v1/home`);
});

module.exports = app;