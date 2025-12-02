import { useState, useEffect } from 'react';
import { getTracks, search, getRecommendations, type Track } from './api';
import { SearchBar } from './components/SearchBar';
import { TrackList } from './components/TrackList';
import { Player } from './components/Player';
import { Disc, Sparkles, Trophy, ListMusic, Compass } from 'lucide-react';

type View = 'discover' | 'charts' | 'lists';

function App() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState<View>('discover');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadViewData('discover');
  }, []);

  const loadViewData = async (view: View) => {
    setIsLoading(true);
    try {
      if (view === 'discover') {
        const allTracks = await getTracks();
        setTracks(allTracks);
      } else if (view === 'charts') {
        // For charts, we'll search for "top hits" to get popular stuff
        const results = await search('top hits');
        setTracks(results.tracks);
      } else if (view === 'lists') {
        // For lists, we'll clear tracks to show the genre list UI
        setTracks([]);
      }
    } catch (error) {
      console.error('Failed to load data', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    loadViewData(view);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      loadViewData(currentView);
      return;
    }
    setIsLoading(true);
    try {
      const results = await search(query);
      setTracks(results.tracks);
      // If searching, we effectively leave the specific view context but keep the nav active
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlay = (track: Track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleGenreClick = async (genre: string) => {
    setIsLoading(true);
    try {
      const results = await search(genre);
      setTracks(results.tracks);
    } catch (error) {
      console.error('Genre search failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  const genres = [
    { name: 'Shoegaze', color: 'from-pink-500 to-rose-500' },
    { name: 'Hip Hop', color: 'from-orange-500 to-amber-500' },
    { name: 'Post-Rock', color: 'from-blue-500 to-cyan-500' },
    { name: 'Electronic', color: 'from-purple-500 to-indigo-500' },
    { name: 'Indie Rock', color: 'from-green-500 to-emerald-500' },
    { name: 'Dream Pop', color: 'from-violet-500 to-fuchsia-500' },
    { name: 'Jazz', color: 'from-yellow-500 to-orange-500' },
    { name: 'Metal', color: 'from-gray-500 to-slate-500' }
  ];

  return (
    <div className="min-h-screen bg-rym-dark text-white pb-32 relative overflow-hidden selection:bg-rym-accent selection:text-white">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-rym-accent/10 rounded-full blur-[100px]"></div>
      </div>

      <header className="bg-rym-card/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => handleViewChange('discover')}>
            <div className="relative">
              <Disc size={32} className="text-rym-accent group-hover:rotate-90 transition-transform duration-700" />
              <div className="absolute inset-0 bg-rym-accent blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Rymcore<span className="text-rym-accent">.fm</span></h1>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <button
              onClick={() => handleViewChange('discover')}
              className={`flex items-center space-x-2 hover:text-white transition-colors hover:scale-105 transform duration-200 ${currentView === 'discover' ? 'text-white' : ''}`}
            >
              <Compass size={18} />
              <span>Discover</span>
            </button>
            <button
              onClick={() => handleViewChange('charts')}
              className={`flex items-center space-x-2 hover:text-white transition-colors hover:scale-105 transform duration-200 ${currentView === 'charts' ? 'text-white' : ''}`}
            >
              <Trophy size={18} />
              <span>Charts</span>
            </button>
            <button
              onClick={() => handleViewChange('lists')}
              className={`flex items-center space-x-2 hover:text-white transition-colors hover:scale-105 transform duration-200 ${currentView === 'lists' ? 'text-white' : ''}`}
            >
              <ListMusic size={18} />
              <span>Lists</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16 animate-[fadeIn_1s_ease-out]">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
            {currentView === 'discover' && 'Sonic perfection.'}
            {currentView === 'charts' && 'Top of the charts.'}
            {currentView === 'lists' && 'Curated selections.'}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            {currentView === 'discover' && 'Explore the highest rated albums from the underground to the mainstream.'}
            {currentView === 'charts' && 'The most popular tracks right now, updated daily.'}
            {currentView === 'lists' && 'Hand-picked genres and moods for every listener.'}
          </p>
        </div>

        <SearchBar onSearch={handleSearch} />

        {currentView === 'lists' && tracks.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {genres.map((genre) => (
              <div
                key={genre.name}
                onClick={() => handleGenreClick(genre.name)}
                className={`h-32 rounded-2xl bg-gradient-to-br ${genre.color} p-6 flex items-end cursor-pointer hover:scale-105 transition-transform shadow-lg group relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                <h3 className="text-2xl font-bold text-white relative z-10">{genre.name}</h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-rym-card/50 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
              <div className="flex items-center space-x-2">
                <Sparkles size={18} className="text-rym-accent" />
                <h3 className="text-lg font-semibold tracking-wide">
                  {currentView === 'discover' ? 'Top Selections' : 'Results'}
                </h3>
              </div>
              {currentView === 'discover' && (
                <button
                  onClick={async () => {
                    setIsLoading(true);
                    const recs = await getRecommendations();
                    setTracks(recs);
                    setIsLoading(false);
                  }}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-sm font-medium text-rym-accent transition-all hover:scale-105 active:scale-95"
                >
                  Shuffle Recommendations
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="p-20 text-center">
                <div className="w-10 h-10 border-4 border-rym-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-400">Loading sonic data...</p>
              </div>
            ) : (
              <TrackList
                tracks={tracks}
                onPlay={handlePlay}
                currentTrackId={currentTrack?.id}
                isPlaying={isPlaying}
              />
            )}
          </div>
        )}
      </main>

      <Player
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
      />
    </div>
  );
}

export default App;
