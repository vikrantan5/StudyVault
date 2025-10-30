import { Check, Bookmark, Star, Clock } from 'lucide-react';
import { formatDuration } from '../lib/youtube';

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: number;
  watched: boolean;
  important: boolean;
  toWatch: boolean;
  onToggleWatched: () => void;
  onToggleImportant: () => void;
  onToggleToWatch: () => void;
  onClick: () => void;
}

export function VideoCard({
  title,
  thumbnail,
  duration,
  watched,
  important,
  toWatch,
  onToggleWatched,
  onToggleImportant,
  onToggleToWatch,
  onClick,
}: VideoCardProps) {
  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700">
      <div className="relative cursor-pointer" onClick={onClick}>
        <img
          src={thumbnail}
          alt={title}
          className="w-full aspect-video object-cover"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {formatDuration(duration)}
        </div>
        {watched && (
          <div className="absolute top-2 left-2 bg-green-500 text-white p-1.5 rounded-full">
            <Check size={16} />
          </div>
        )}
      </div>

      <div className="p-4">
        <h3
          className="font-semibold text-gray-900 dark:text-white line-clamp-2 mb-3 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          onClick={onClick}
        >
          {title}
        </h3>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWatched();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              watched
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Check size={14} />
            <span>Watched</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleToWatch();
            }}
            className={`p-1.5 rounded-lg transition-all ${
              toWatch
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title="To Watch"
          >
            <Bookmark size={14} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleImportant();
            }}
            className={`p-1.5 rounded-lg transition-all ${
              important
                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title="Important"
          >
            <Star size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
