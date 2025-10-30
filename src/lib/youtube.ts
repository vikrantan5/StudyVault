const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  duration: number;
  position: number;
}

export interface YouTubePlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videos: YouTubeVideo[];
  totalDuration: number;
}

function parseDuration(duration: string): number {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;

  const hours = parseInt(match[1] || '0');
  const minutes = parseInt(match[2] || '0');
  const seconds = parseInt(match[3] || '0');

  return hours * 3600 + minutes * 60 + seconds;
}

export async function fetchPlaylistData(playlistUrl: string): Promise<YouTubePlaylist> {
  if (!YOUTUBE_API_KEY) {
    throw new Error('YouTube API key not configured. Please add VITE_YOUTUBE_API_KEY to your .env file');
  }

  const playlistIdMatch = playlistUrl.match(/[?&]list=([^&]+)/);
  if (!playlistIdMatch) {
    throw new Error('Invalid YouTube playlist URL');
  }

  const playlistId = playlistIdMatch[1];

  const playlistResponse = await fetch(
    `https://www.googleapis.com/youtube/v3/playlists?part=snippet&id=${playlistId}&key=${YOUTUBE_API_KEY}`
  );

  if (!playlistResponse.ok) {
    throw new Error('Failed to fetch playlist information');
  }

  const playlistData = await playlistResponse.json();

  if (!playlistData.items || playlistData.items.length === 0) {
    throw new Error('Playlist not found');
  }

  const playlist = playlistData.items[0];

  const videos: YouTubeVideo[] = [];
  let nextPageToken = '';
  let position = 0;

  do {
    const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${YOUTUBE_API_KEY}${nextPageToken ? `&pageToken=${nextPageToken}` : ''}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch playlist items');
    }

    const data = await response.json();

    const videoIds = data.items
      .filter((item: any) => item.snippet.resourceId.videoId)
      .map((item: any) => item.snippet.resourceId.videoId)
      .join(',');

    if (videoIds) {
      const videoDetailsResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      );

      if (videoDetailsResponse.ok) {
        const videoDetails = await videoDetailsResponse.json();

        for (const video of videoDetails.items) {
          videos.push({
            id: video.id,
            title: video.snippet.title,
            thumbnail: video.snippet.thumbnails.medium.url,
            duration: parseDuration(video.contentDetails.duration),
            position: position++
          });
        }
      }
    }

    nextPageToken = data.nextPageToken || '';
  } while (nextPageToken);

  const totalDuration = videos.reduce((sum, video) => sum + video.duration, 0);

  return {
    id: playlistId,
    title: playlist.snippet.title,
    description: playlist.snippet.description,
    thumbnail: playlist.snippet.thumbnails.medium?.url || '',
    videos,
    totalDuration
  };
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}
