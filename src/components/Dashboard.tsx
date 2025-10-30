import { useEffect, useState } from 'react';
import { BookOpen, Clock, TrendingUp, Award, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatDuration } from '../lib/youtube';

interface DashboardStats {
  totalPlaylists: number;
  totalVideos: number;
  watchedVideos: number;
  totalStudyTime: number;
  streakCount: number;
  weeklyActivity: { date: string; count: number; time: number }[];
}

export function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalPlaylists: 0,
    totalVideos: 0,
    watchedVideos: 0,
    totalStudyTime: 0,
    streakCount: 0,
    weeklyActivity: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    try {
      const { data: playlists } = await supabase
        .from('playlists')
        .select('id, watched_videos, total_videos')
        .eq('user_id', user!.id);

      const { data: videos } = await supabase
        .from('videos')
        .select('duration, watched, playlist_id')
        .in('playlist_id', playlists?.map(p => p.id) || []);

      const { data: profile } = await supabase
        .from('profiles')
        .select('streak_count, total_study_time')
        .eq('id', user!.id)
        .maybeSingle();

      const today = new Date();
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 7);

      const { data: sessions } = await supabase
        .from('study_sessions')
        .select('study_date, videos_watched, study_time')
        .eq('user_id', user!.id)
        .gte('study_date', sevenDaysAgo.toISOString().split('T')[0])
        .order('study_date', { ascending: true });

      const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(sevenDaysAgo);
        date.setDate(sevenDaysAgo.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];
        const session = sessions?.find(s => s.study_date === dateStr);
        return {
          date: dateStr,
          count: session?.videos_watched || 0,
          time: session?.study_time || 0,
        };
      });

      const watchedVideos = videos?.filter(v => v.watched).length || 0;
      const totalStudyTime = videos
        ?.filter(v => v.watched)
        .reduce((sum, v) => sum + v.duration, 0) || 0;

      setStats({
        totalPlaylists: playlists?.length || 0,
        totalVideos: videos?.length || 0,
        watchedVideos,
        totalStudyTime: totalStudyTime / 60,
        streakCount: profile?.streak_count || 0,
        weeklyActivity,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const completionPercentage = stats.totalVideos > 0
    ? Math.round((stats.watchedVideos / stats.totalVideos) * 100)
    : 0;

  const statCards = [
    {
      label: 'Total Courses',
      value: stats.totalPlaylists,
      icon: BookOpen,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Videos Watched',
      value: `${stats.watchedVideos}/${stats.totalVideos}`,
      icon: TrendingUp,
      color: 'bg-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Study Time',
      value: `${Math.round(stats.totalStudyTime)}m`,
      icon: Clock,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      label: 'Day Streak',
      value: `${stats.streakCount} days`,
      icon: Award,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
  ];

  const maxActivity = Math.max(...stats.weeklyActivity.map(d => d.count), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your learning progress and stay motivated
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.bgColor}`}>
                  <Icon className={`${card.color.replace('bg-', 'text-')}`} size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {card.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar size={24} />
            Weekly Activity
          </h2>
          <div className="space-y-3">
            {stats.weeklyActivity.map((day, index) => {
              const date = new Date(day.date);
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const percentage = (day.count / maxActivity) * 100;

              return (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      {dayName}
                    </span>
                    <span className="text-gray-900 dark:text-white font-semibold">
                      {day.count} videos • {day.time}m
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp size={24} />
            Overall Progress
          </h2>
          <div className="text-center py-8">
            <div className="relative inline-flex items-center justify-center w-40 h-40 mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-gray-200 dark:stroke-gray-700"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-blue-500"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - completionPercentage / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {completionPercentage}%
                </span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Course Completion
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {stats.watchedVideos} of {stats.totalVideos} videos completed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
