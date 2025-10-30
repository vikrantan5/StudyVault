import { useEffect, useState } from 'react';
import { Search, FileText, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Note {
  id: string;
  content: string;
  video_title?: string;
  created_at: string;
  updated_at: string;
}

export function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user) {
      loadNotes();
    }
  }, [user]);

  const loadNotes = async () => {
    const { data: notesData } = await supabase
      .from('notes')
      .select(`
        id,
        content,
        created_at,
        updated_at,
        video_id
      `)
      .eq('user_id', user!.id)
      .order('updated_at', { ascending: false });

    if (notesData) {
      const videoIds = notesData.map((n: any) => n.video_id);
      const { data: videos } = await supabase
        .from('videos')
        .select('id, title')
        .in('id', videoIds);

      const notesWithTitles = notesData.map((note: any) => {
        const video = videos?.find((v) => v.id === note.video_id);
        return {
          ...note,
          video_title: video?.title,
        };
      });

      setNotes(notesWithTitles);
    }
  };

  const handleDeleteNote = async (id: string) => {
    if (!confirm('Are you sure you want to delete this note?')) return;
    await supabase.from('notes').delete().eq('id', id);
    loadNotes();
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.video_title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Notes</h1>
        <p className="text-gray-600 dark:text-gray-400">
          All your study notes in one place
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes..."
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {filteredNotes.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            {notes.length === 0
              ? 'No notes yet. Add notes while watching videos!'
              : 'No notes found'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  {note.video_title && (
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {note.video_title}
                    </h3>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Last updated: {new Date(note.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {note.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
