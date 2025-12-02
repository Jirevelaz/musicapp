import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import type { Track } from '../api';

interface PlayerProps {
    currentTrack: Track | null;
    isPlaying: boolean;
    onPlayPause: () => void;
}

export const Player: React.FC<PlayerProps> = ({ currentTrack, isPlaying, onPlayPause }) => {
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio();
        audioRef.current.volume = volume;

        const updateProgress = () => {
            if (audioRef.current) {
                setProgress(audioRef.current.currentTime);
                setDuration(audioRef.current.duration || 0);
            }
        };

        const handleEnded = () => {
            if (isPlaying) onPlayPause();
            setProgress(0);
        };

        audioRef.current.addEventListener('timeupdate', updateProgress);
        audioRef.current.addEventListener('ended', handleEnded);

        return () => {
            if (audioRef.current) {
                audioRef.current.removeEventListener('timeupdate', updateProgress);
                audioRef.current.removeEventListener('ended', handleEnded);
                audioRef.current.pause();
            }
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            if (currentTrack) {
                // Only change src if it's different to avoid reloading
                if (!audioRef.current.src.includes(currentTrack.previewUrl)) {
                    audioRef.current.src = currentTrack.previewUrl;
                    if (isPlaying) audioRef.current.play().catch(console.error);
                } else {
                    if (isPlaying) audioRef.current.play().catch(console.error);
                    else audioRef.current.pause();
                }
            } else {
                audioRef.current.pause();
            }
        }
    }, [currentTrack, isPlaying]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    const formatTime = (time: number) => {
        if (isNaN(time)) return "0:00";
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setProgress(time);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        setIsMuted(vol === 0);
    };

    if (!currentTrack) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-rym-card/95 backdrop-blur-md border-t border-white/10 p-4 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Track Info */}
                <div className="flex items-center space-x-4 w-full md:w-1/3">
                    <div className="w-14 h-14 bg-gray-800 rounded-md overflow-hidden shadow-lg flex-shrink-0">
                        {currentTrack.album?.coverUrl && (
                            <img src={currentTrack.album.coverUrl} alt={currentTrack.album.title} className="w-full h-full object-cover" />
                        )}
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-white font-medium truncate">{currentTrack.title}</h3>
                        <p className="text-sm text-gray-400 truncate">{currentTrack.artist?.name}</p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-center w-full md:w-1/3">
                    <div className="flex items-center space-x-6 mb-2">
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <SkipBack size={20} />
                        </button>
                        <button
                            onClick={onPlayPause}
                            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-lg"
                        >
                            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                        </button>
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <SkipForward size={20} />
                        </button>
                    </div>

                    <div className="w-full flex items-center space-x-3 text-xs text-gray-400 font-mono">
                        <span>{formatTime(progress)}</span>
                        <input
                            type="range"
                            min="0"
                            max={duration || 30}
                            value={progress}
                            onChange={handleSeek}
                            className="flex-1 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
                        />
                        <span>{formatTime(duration || 30)}</span>
                    </div>
                </div>

                {/* Volume */}
                <div className="hidden md:flex items-center justify-end space-x-3 w-1/3">
                    <button onClick={() => setIsMuted(!isMuted)} className="text-gray-400 hover:text-white">
                        {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-24 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                    />
                </div>
            </div>
        </div>
    );
};
