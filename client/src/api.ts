import axios from 'axios';

const API_URL = '/api';

export const api = axios.create({
    baseURL: API_URL,
});

export interface Track {
    id: string;
    title: string;
    albumId: string;
    artistId: string;
    duration: number;
    previewUrl: string;
    artist?: Artist;
    album?: Album;
}

export interface Artist {
    id: string;
    name: string;
    genre: string[];
}

export interface Album {
    id: string;
    title: string;
    artistId: string;
    year: number;
    coverUrl: string;
    artist?: Artist;
}

export const getTracks = async () => {
    const response = await api.get<Track[]>('/tracks');
    return response.data;
};

export const search = async (query: string) => {
    const response = await api.get<{ tracks: Track[], artists: Artist[], albums: Album[] }>(`/search?q=${query}`);
    return response.data;
};

export const getRecommendations = async () => {
    const response = await api.get<Track[]>('/recommendations');
    return response.data;
};
