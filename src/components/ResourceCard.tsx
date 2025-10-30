import { ExternalLink, FileText, Github, Link as LinkIcon, MessageSquare, Trash2 } from 'lucide-react';

interface ResourceCardProps {
  id: string;
  title: string;
  description: string;
  type: string;
  url: string;
  tags: string[];
  onDelete: () => void;
}

export function ResourceCard({ title, description, type, url, tags, onDelete }: ResourceCardProps) {
  const getIcon = () => {
    switch (type.toLowerCase()) {
      case 'telegram':
        return <MessageSquare size={24} className="text-blue-500" />;
      case 'pdf':
        return <FileText size={24} className="text-red-500" />;
      case 'github':
        return <Github size={24} className="text-gray-800 dark:text-white" />;
      default:
        return <LinkIcon size={24} className="text-gray-600" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-200 dark:border-gray-700 group">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg flex-shrink-0">
          {getIcon()}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-1">
              {title}
            </h3>
            <button
              onClick={onDelete}
              className="opacity-0 group-hover:opacity-100 p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
              title="Delete resource"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
              {description}
            </p>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Visit Resource
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
