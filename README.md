# Anime API Server 🎌

A comprehensive anime API server that aggregates multiple anime providers including Consumet, HiAnime, and others. This project provides a unified API interface compatible with various anime streaming platforms.

## Features

- **Multiple Providers**: Supports Zoro, Gogoanime, and other popular anime sources
- **Unified API**: Compatible with HiAnime API format
- **Comprehensive Endpoints**: Home, search, anime info, episodes, and streaming data
- **CORS Enabled**: Ready for frontend integration
- **Express.js Backend**: Fast and reliable Node.js server

## API Endpoints

- `GET /` - Base route with endpoint documentation
- `GET /api/v1/home` - Get home page data with trending, popular anime
- `GET /api/v1/search?keyword={query}&page={page}` - Search anime
- `GET /api/v1/anime/{id}` - Get detailed anime information
- `GET /api/v1/episodes/{id}` - Get episode list for anime
- `GET /api/v1/stream?id={episodeId}` - Get streaming sources
- `GET /ping` - Health check endpoint

## Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/anime-api-server.git
cd anime-api-server
```

2. Install dependencies
```bash
npm install
```

3. Start the server
```bash
node consumet-hianime-server.js
```

The server will start on port 3030 by default. You can set a custom port using the `PORT` environment variable.

## Usage

### Example Requests

**Get Home Page Data:**
```bash
curl http://localhost:3030/api/v1/home
```

**Search Anime:**
```bash
curl "http://localhost:3030/api/v1/search?keyword=naruto&page=1"
```

**Get Anime Info:**
```bash
curl http://localhost:3030/api/v1/anime/naruto-20
```

## Project Structure

- `consumet-hianime-server.js` - Main server file
- `consumet.ts/` - Consumet API integration
- `alternative-api/` - Alternative API implementations
- `hianime-API/` - HiAnime API compatibility layer
- `watanuki/` - Frontend integration files
- `zenime/` - Additional anime sources

## Dependencies

- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Consumet API** - Anime data provider

## Contributing

Feel free to contribute to this project by submitting pull requests or opening issues for bug reports and feature requests.

## License

This project is for educational purposes only. Please respect the terms of service of the anime providers being used.

## Deployment

This API can be deployed on various platforms:
- Heroku
- Vercel
- Railway
- DigitalOcean
- AWS

Make sure to set the `PORT` environment variable in your deployment platform.