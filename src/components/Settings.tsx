import { useState } from 'react';
import { Key, Bell, Database } from 'lucide-react';

export function Settings() {
  const [youtubeApiKey, setYoutubeApiKey] = useState(
    import.meta.env.VITE_YOUTUBE_API_KEY || ''
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configure your StudyRoom preferences
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Key className="text-blue-600 dark:text-blue-400" size={24} />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">YouTube API Key</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Add your YouTube Data API v3 key to fetch playlist information. Get your API key from
            the{' '}
            <a
              href="https://console.cloud.google.com/apis/credentials"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Google Cloud Console
            </a>
            .
          </p>
          <div className="flex gap-3">
            <input
              type="text"
              value={youtubeApiKey}
              onChange={(e) => setYoutubeApiKey(e.target.value)}
              placeholder="Your YouTube API Key"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSave}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all"
            >
              {saved ? 'Saved!' : 'Save'}
            </button>
          </div>
          <p className="text-sm text-yellow-600 dark:text-yellow-500 mt-3">
            Note: To persist this setting, add VITE_YOUTUBE_API_KEY to your .env file
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="text-blue-600 dark:text-blue-400" size={24} />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Notifications</h2>
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700 dark:text-gray-300">
                Daily study reminders
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700 dark:text-gray-300">
                Streak milestone celebrations
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-700 dark:text-gray-300">
                Weekly progress reports
              </span>
            </label>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Database className="text-blue-600 dark:text-blue-400" size={24} />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Database Setup</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            To enable full functionality, you need to set up the database tables. Run the following
            SQL in your Supabase SQL Editor:
          </p>
          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-gray-800 dark:text-gray-200">
              {`-- Create all required tables
-- Visit Supabase Dashboard > SQL Editor
-- Paste and run the migration SQL

-- Tables: profiles, playlists, videos,
-- notes, resources, study_sessions`}
            </pre>
          </div>
          <a
            href="https://supabase.com/dashboard/project/_/sql"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            Open Supabase SQL Editor →
          </a>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
            Getting Started
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800 dark:text-blue-400">
            <li>Set up your YouTube API key above</li>
            <li>Run the database migration in Supabase</li>
            <li>Start adding playlists in My Courses</li>
            <li>Track your progress in Dashboard</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
