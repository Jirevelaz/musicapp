import React from 'react';
import { Play, Clock, Music } from 'lucide-react';
import type { Track } from '../api';

interface TrackListProps {
    tracks: Track[];
    onPlay: (track: Track) => void;
    currentTrackId?: string;
    isPlaying?: boolean;
}

export const TrackList: React.FC<TrackListProps> = ({ tracks, onPlay, currentTrackId, isPlaying }) => {
    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (tracks.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                <Music size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-xl">No tracks found. Try searching for something else.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider border-b border-gray-800 mb-2">
                <div className="w-8 text-center">#</div>
                <div>Title</div>
                <div className="hidden md:block">Album</div>
                <div className="flex justify-end"><Clock size={16} /></div>
            </div>
            <div className="space-y-1 pb-4">
                {tracks.map((track, index) => {
                    const isCurrent = currentTrackId === track.id;
                    return (
                        <div
                            key={track.id}
                            onClick={() => onPlay(track)}
                            className={`group grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-6 py-3 rounded-xl items-center cursor-pointer transition-all duration-200 ${isCurrent ? 'bg-white/10 text-rym-accent shadow-lg scale-[1.01]' : 'hover:bg-white/5 text-gray-300 hover:scale-[1.005]'
                                }`}
                        >
                            <div className="w-8 flex justify-center">
                                {isCurrent && isPlaying ? (
                                    <div className="flex space-x-[2px] items-end h-4">
                                        <div className="w-1 bg-rym-accent animate-[bounce_1s_infinite] h-2"></div>
                                        <div className="w-1 bg-rym-accent animate-[bounce_1.2s_infinite] h-4"></div>
                                        <div className="w-1 bg-rym-accent animate-[bounce_0.8s_infinite] h-3"></div>
                                    </div>
                                ) : (
                                    <>
                                        <span className="group-hover:hidden text-gray-500 font-mono text-sm">{index + 1}</span>
                                        <Play size={16} className={`hidden group-hover:block ${isCurrent ? 'text-rym-accent' : 'text-white'}`} fill="currentColor" />
                                    </>
                                )}
                            </div>
                            <div className="flex items-center space-x-4">
                                {track.album?.coverUrl ? (
                                    <img src={track.album.coverUrl} alt="" className="w-12 h-12 rounded-md object-cover shadow-sm group-hover:shadow-md transition-shadow" />
                                ) : (
                                    <div className="w-12 h-12 bg-gray-800 rounded-md flex items-center justify-center">
                                        <Music size={20} className="text-gray-600" />
                                    </div>
                                )}
                                <div>
                                    <div className={`font-medium text-base ${isCurrent ? 'text-rym-accent' : 'text-white'}`}>{track.title}</div>
                                    <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">{track.artist?.name}</div>
                                </div>
                            </div>
                            <div className="hidden md:block text-gray-400 truncate text-sm">{track.album?.title}</div>
                            <div className="text-right text-gray-400 font-mono text-sm">{formatDuration(track.duration)}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
