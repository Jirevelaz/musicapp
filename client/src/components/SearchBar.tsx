import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-12">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-rym-accent to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for artists, albums, or tracks..."
                        className="w-full bg-rym-card text-rym-text pl-14 pr-6 py-4 rounded-full border border-gray-700 focus:border-rym-accent focus:ring-2 focus:ring-rym-accent/50 outline-none transition-all duration-300 placeholder-gray-500 text-lg shadow-xl"
                    />
                    <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-rym-accent transition-colors duration-300" size={24} />
                </div>
            </div>
        </form>
    );
};
