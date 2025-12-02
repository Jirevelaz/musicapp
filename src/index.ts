import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { Track, Album, Artist } from './types';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Cache for iTunes results to avoid rate limiting and improve speed
let tracksCache: Track[] = [];

// Helper to map iTunes result to our Track interface
const mapItunesTrack = (item: any): Track => ({
    id: item.trackId.toString(),
    title: item.trackName,
    albumId: item.collectionId.toString(),
    artistId: item.artistId.toString(),
    duration: item.trackTimeMillis / 1000,
    previewUrl: item.previewUrl,
    artist: {
        id: item.artistId.toString(),
        name: item.artistName,
        genre: [item.primaryGenreName]
    },
    album: {
        id: item.collectionId.toString(),
        title: item.collectionName,
        artistId: item.artistId.toString(),
        year: new Date(item.releaseDate).getFullYear(),
        coverUrl: item.artworkUrl100.replace('100x100', '600x600') // Get higher res image
    }
});

// Expanded Seed data with "Rymcore" artists
const SEED_ARTISTS = [
    'Radiohead', 'MF DOOM', 'Kendrick Lamar', 'My Bloody Valentine',
    'Godspeed You! Black Emperor', 'Björk', 'Aphex Twin', 'Neutral Milk Hotel',
    'Slint', 'The Velvet Underground', 'Talking Heads', 'David Bowie',
    'Pink Floyd', 'King Crimson', 'Portishead', 'Massive Attack',
    'Burial', 'Boards of Canada', 'Swans', 'Sonic Youth',
    'Pixies', 'Cocteau Twins', 'The Cure', 'Joy Division',
    'New Order', 'Depeche Mode', 'Nine Inch Nails', 'Tool',
    'Deftones', 'System of a Down', 'Rage Against the Machine', 'Wu-Tang Clan',
    'Nas', 'A Tribe Called Quest', 'OutKast', 'Madlib',
    'J Dilla', 'Flying Lotus', 'Thundercat', 'Frank Ocean',
    'Tyler, The Creator', 'Earl Sweatshirt', 'Danny Brown', 'Death Grips',
    'JPEGMAFIA', 'Black Country, New Road', 'Black Midi', 'Squid'
];

const fetchInitialData = async () => {
    try {
        // Pick 10 random artists from the seed list to fetch initially
        const shuffledArtists = [...SEED_ARTISTS].sort(() => 0.5 - Math.random()).slice(0, 10);

        const promises = shuffledArtists.map(artist =>
            axios.get(`https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=5`)
        );

        const results = await Promise.all(promises);
        const allTracks = results.flatMap(r => r.data.results).map(mapItunesTrack);

        // Shuffle and deduplicate
        tracksCache = allTracks
            .filter((v, i, a) => a.findIndex(t => t.id === v.id) === i)
            .sort(() => 0.5 - Math.random());

        console.log(`Cached ${tracksCache.length} tracks from iTunes`);
    } catch (error) {
        console.error('Failed to fetch initial data from iTunes:', error);
    }
};

// Fetch initial data on startup
fetchInitialData();

app.get('/', (req: Request, res: Response) => {
    res.send('Rymcore Music API is running (iTunes Integrated)');
});

// GET /api/tracks - List all cached tracks
app.get('/api/tracks', (req: Request, res: Response) => {
    res.json(tracksCache);
});

// GET /api/search - Search iTunes
app.get('/api/search', async (req: Request, res: Response) => {
    const query = req.query.q as string;

    if (!query) {
        res.json({ tracks: [], artists: [], albums: [] });
        return;
    }

    try {
        const response = await axios.get(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=25`);
        const tracks = response.data.results.map(mapItunesTrack);

        // Extract unique artists and albums from the tracks
        const artists = tracks.map((t: Track) => t.artist).filter((v: Artist | undefined, i: number, a: (Artist | undefined)[]) => v && a.findIndex(t => t?.id === v.id) === i);
        const albums = tracks.map((t: Track) => t.album).filter((v: Album | undefined, i: number, a: (Album | undefined)[]) => v && a.findIndex(t => t?.id === v.id) === i);

        res.json({ tracks, artists, albums });
    } catch (error) {
        console.error('Search failed:', error);
        res.status(500).json({ error: 'Search failed' });
    }
});

// GET /api/recommendations - Get random tracks (cached or fresh)
app.get('/api/recommendations', async (req: Request, res: Response) => {
    try {
        // 30% chance to fetch fresh recommendations from a random seed artist
        if (Math.random() < 0.3) {
            const randomArtist = SEED_ARTISTS[Math.floor(Math.random() * SEED_ARTISTS.length)];
            const response = await axios.get(`https://itunes.apple.com/search?term=${encodeURIComponent(randomArtist)}&entity=song&limit=5`);
            const newTracks = response.data.results.map(mapItunesTrack);

            // Add to cache if not exists
            newTracks.forEach((track: Track) => {
                if (!tracksCache.find(t => t.id === track.id)) {
                    tracksCache.push(track);
                }
            });

            res.json(newTracks);
            return;
        }

        // Otherwise return random cached tracks
        const shuffled = [...tracksCache].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5);
        res.json(selected);
    } catch (error) {
        console.error('Recommendation fetch failed:', error);
        // Fallback to cache
        const shuffled = [...tracksCache].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5);
        res.json(selected);
    }
});

if (!process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

export default app;
