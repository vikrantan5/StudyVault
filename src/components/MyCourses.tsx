import { useEffect, useState } from 'react';
import { Plus, Search, Filter, Trash2, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { fetchPlaylistData } from '../lib/youtube';
import { VideoCard } from './VideoCard';
import { ProgressBar } from './ProgressBar';

interface Playlist {
  id: string;
  youtube_playlist_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  category: string;
  total_videos: number;
  watched_videos: number;
  total_duration: number;
}

interface Video {
  id: string;
  playlist_id: string;
  youtube_video_id: string;
  title: string;
  thumbnail_url: string;
  duration: number;
  position: number;
  watched: boolean;
  important: boolean;
  to_watch: boolean;
}

const CATEGORIES = ['All', 'Frontend', 'Backend', 'DSA', 'AI/ML', 'Personal Growth', 'General'];

export function MyCourses() {
  const { user } = useAuth();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadPlaylists();
    }
  }, [user]);

  useEffect(() => {
    if (selectedPlaylist) {
      loadVideos(selectedPlaylist.id);
    }
  }, [selectedPlaylist]);

  const loadPlaylists = async () => {
    const { data } = await supabase
      .from('playlists')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false });

    if (data) {
      setPlaylists(data);
    }
  };

  const loadVideos = async (playlistId: string) => {
    const { data } = await supabase
      .from('videos')
      .select('*')
      .eq('playlist_id', playlistId)
      .order('position', { ascending: true });

    if (data) {
      setVideos(data);
    }
  };

  const handleAddPlaylist = async () => {
    if (!playlistUrl.trim()) return;

    setLoading(true);
    try {
      const playlistData = await fetchPlaylistData(playlistUrl);

      const { data: playlist, error: playlistError } = await supabase
        .from('playlists')
        .insert({
          user_id: user!.id,
          youtube_playlist_id: playlistData.id,
          title: playlistData.title,
          description: playlistData.description,
          thumbnail_url: playlistData.thumbnail,
          category: selectedCategory,
          total_videos: playlistData.videos.length,
          watched_videos: 0,
          total_duration: playlistData.totalDuration,
        })
        .select()
        .single();

      if (playlistError) throw playlistError;

      const videoInserts = playlistData.videos.map((video) => ({
        playlist_id: playlist.id,
        youtube_video_id: video.id,
        title: video.title,
        thumbnail_url: video.thumbnail,
        duration: video.duration,
        position: video.position,
        watched: false,
        important: false,
        to_watch: false,
      }));

      await supabase.from('videos').insert(videoInserts);

      setShowAddModal(false);
      setPlaylistUrl('');
      setSelectedCategory('General');
      loadPlaylists();
    } catch (error: any) {
      alert(error.message || 'Failed to add playlist');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlaylist = async (playlistId: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    await supabase.from('playlists').delete().eq('id', playlistId);
    loadPlaylists();
    if (selectedPlaylist?.id === playlistId) {
      setSelectedPlaylist(null);
      setVideos([]);
    }
  };

  const handleUpdateVideo = async (videoId: string, updates: Partial<Video>) => {
    await supabase.from('videos').update(updates).eq('id', videoId);

    if (updates.watched !== undefined) {
      const video = videos.find(v => v.id === videoId);
      if (video && selectedPlaylist) {
        const watchedDelta = updates.watched ? 1 : -1;
        await supabase
          .from('playlists')
          .update({ watched_videos: selectedPlaylist.watched_videos + watchedDelta })
          .eq('id', selectedPlaylist.id);

        if (updates.watched) {
          const today = new Date().toISOString().split('T')[0];
          await supabase
            .from('study_sessions')
            .upsert({
              user_id: user!.id,
              study_date: today,
              videos_watched: 1,
              study_time: Math.round(video.duration / 60),
            }, {
              onConflict: 'user_id,study_date',
            });
        }
      }
    }

    loadVideos(selectedPlaylist!.id);
    loadPlaylists();
  };

  const filteredPlaylists = playlists.filter(
    (p) =>
      (filterCategory === 'All' || p.category === filterCategory) &&
      (p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (selectedVideo) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedVideo(null)}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
        >
          ← Back to playlist
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo.youtube_video_id}`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {selectedVideo.title}
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  handleUpdateVideo(selectedVideo.id, { watched: !selectedVideo.watched });
                  setSelectedVideo({ ...selectedVideo, watched: !selectedVideo.watched });
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedVideo.watched
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {selectedVideo.watched ? 'Watched' : 'Mark as Watched'}
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${selectedVideo.youtube_video_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all inline-flex items-center gap-2"
              >
                Watch on YouTube
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedPlaylist) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setVideos([]);
          }}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
        >
          ← Back to courses
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-6 mb-6">
            <img
              src={selectedPlaylist.thumbnail_url}
              alt={selectedPlaylist.title}
              className="w-48 aspect-video object-cover rounded-lg"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedPlaylist.title}
                </h1>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium rounded-lg">
                  {selectedPlaylist.category}
                </span>
              </div>
              {selectedPlaylist.description && (
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {selectedPlaylist.description}
                </p>
              )}
              <ProgressBar
                current={selectedPlaylist.watched_videos}
                total={selectedPlaylist.total_videos}
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Course Videos ({videos.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                {...video}
                onToggleWatched={() =>
                  handleUpdateVideo(video.id, { watched: !video.watched })
                }
                onToggleImportant={() =>
                  handleUpdateVideo(video.id, { important: !video.important })
                }
                onToggleToWatch={() =>
                  handleUpdateVideo(video.id, { to_watch: !video.to_watch })
                }
                onClick={() => setSelectedVideo(video)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Courses</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize and track your learning playlists
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all"
        >
          <Plus size={20} />
          Add Playlist
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredPlaylists.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {playlists.length === 0 ? 'No courses yet. Add your first playlist!' : 'No courses found'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaylists.map((playlist) => (
            <div
              key={playlist.id}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700 group cursor-pointer"
              onClick={() => setSelectedPlaylist(playlist)}
            >
              <div className="relative">
                <img
                  src={playlist.thumbnail_url}
                  alt={playlist.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute top-2 right-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePlaylist(playlist.id);
                    }}
                    className="p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                    {playlist.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 mb-3">
                  {playlist.title}
                </h3>
                <ProgressBar
                  current={playlist.watched_videos}
                  total={playlist.total_videos}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Add YouTube Playlist
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Playlist URL
                </label>
                <input
                  type="url"
                  value={playlistUrl}
                  onChange={(e) => setPlaylistUrl(e.target.value)}
                  placeholder="https://www.youtube.com/playlist?list=..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setPlaylistUrl('');
                    setSelectedCategory('General');
                  }}
                  className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPlaylist}
                  disabled={loading || !playlistUrl.trim()}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Adding...' : 'Add Playlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
