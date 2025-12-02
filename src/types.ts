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
