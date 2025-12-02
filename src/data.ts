import { Artist, Album, Track } from './types';

export const artists: Artist[] = [
    { id: '1', name: 'Radiohead', genre: ['Art Rock', 'Alternative Rock', 'Electronic'] },
    { id: '2', name: 'MF DOOM', genre: ['Abstract Hip Hop', 'Experimental Hip Hop'] },
    { id: '3', name: 'My Bloody Valentine', genre: ['Shoegaze', 'Noise Pop'] },
    { id: '4', name: 'Kendrick Lamar', genre: ['Conscious Hip Hop', 'West Coast Hip Hop'] },
    { id: '5', name: 'Godspeed You! Black Emperor', genre: ['Post-Rock', 'Drone'] }
];

export const albums: Album[] = [
    { id: '1', title: 'OK Computer', artistId: '1', year: 1997, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/b/ba/Radioheadokcomputer.png' },
    { id: '2', title: 'Madvillainy', artistId: '2', year: 2004, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/5/5e/Madvillainy_cover.png' },
    { id: '3', title: 'Loveless', artistId: '3', year: 1991, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4b/My_Bloody_Valentine_-_Loveless.png' },
    { id: '4', title: 'To Pimp a Butterfly', artistId: '4', year: 2015, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/f/f6/Kendrick_Lamar_-_To_Pimp_a_Butterfly.png' },
    { id: '5', title: 'Lift Your Skinny Fists Like Antennas to Heaven', artistId: '5', year: 2000, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/90/Lift_Your_Skinny_Fists_Like_Antennas_to_Heaven.jpg' }
];

export const tracks: Track[] = [
    // OK Computer
    { id: '1', title: 'Paranoid Android', albumId: '1', artistId: '1', duration: 387, previewUrl: 'https://p.scdn.co/mp3-preview/mock-paranoid-android' },
    { id: '2', title: 'Karma Police', albumId: '1', artistId: '1', duration: 261, previewUrl: 'https://p.scdn.co/mp3-preview/mock-karma-police' },

    // Madvillainy
    { id: '3', title: 'Accordion', albumId: '2', artistId: '2', duration: 118, previewUrl: 'https://p.scdn.co/mp3-preview/mock-accordion' },
    { id: '4', title: 'All Caps', albumId: '2', artistId: '2', duration: 130, previewUrl: 'https://p.scdn.co/mp3-preview/mock-all-caps' },

    // Loveless
    { id: '5', title: 'Only Shallow', albumId: '3', artistId: '3', duration: 257, previewUrl: 'https://p.scdn.co/mp3-preview/mock-only-shallow' },
    { id: '6', title: 'When You Sleep', albumId: '3', artistId: '3', duration: 251, previewUrl: 'https://p.scdn.co/mp3-preview/mock-when-you-sleep' },

    // To Pimp a Butterfly
    { id: '7', title: 'King Kunta', albumId: '4', artistId: '4', duration: 234, previewUrl: 'https://p.scdn.co/mp3-preview/mock-king-kunta' },
    { id: '8', title: 'Alright', albumId: '4', artistId: '4', duration: 219, previewUrl: 'https://p.scdn.co/mp3-preview/mock-alright' },

    // LYSFLATH
    { id: '9', title: 'Storm', albumId: '5', artistId: '5', duration: 1352, previewUrl: 'https://p.scdn.co/mp3-preview/mock-storm' }
];
