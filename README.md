# StudyRoom

A personalized study management web application designed for self-learners and students to track learning progress, organize YouTube playlists, save study resources, and visualize progress in one beautiful dashboard.

## Features

### Core Functionality

- **YouTube Playlist Integration**: Add YouTube playlists and automatically fetch video details using YouTube Data API v3
- **Video Tracking**: Mark videos as watched, to-watch, or important
- **Progress Tracking**: Visualize your learning progress with charts and statistics
- **Study Resources Hub**: Save and organize study materials (Telegram channels, PDFs, GitHub repos, articles)
- **Notes Management**: Take notes for each video with markdown support
- **Telegram Links**: Dedicated section for Telegram study channels
- **Streak Tracker**: Monitor your daily learning streak
- **Dark Mode**: Full dark mode support with smooth transitions

### Dashboard Features

- Total courses overview
- Videos watched statistics
- Total study time tracking
- Daily streak counter
- Weekly activity chart
- Overall progress visualization

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Authentication + Database)
- **Icons**: Lucide React
- **API**: YouTube Data API v3

## Getting Started

### Prerequisites

1. Node.js (v18 or higher)
2. A Supabase account
3. A YouTube Data API v3 key

### Setup Instructions

#### 1. Clone and Install

```bash
npm install
```

#### 2. Configure Environment Variables

The `.env` file already contains your Supabase credentials. Add your YouTube API key:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_YOUTUBE_API_KEY=your_youtube_api_key
```

To get a YouTube API key:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable YouTube Data API v3
4. Create credentials (API Key)
5. Copy the API key to your `.env` file

#### 3. Set Up Database

Run the SQL migration in your Supabase SQL Editor:

1. Open your [Supabase Dashboard](https://supabase.com/dashboard)
2. Go to SQL Editor
3. Copy the contents of `supabase-migration.sql`
4. Paste and execute

This will create all required tables:
- `profiles` - User profiles
- `playlists` - YouTube playlists
- `videos` - Individual videos from playlists
- `notes` - User notes for videos
- `resources` - Study resources
- `study_sessions` - Daily study tracking

#### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage Guide

### Getting Started

1. **Sign Up**: Create an account using email and password
2. **Add YouTube API Key**: Go to Settings and add your YouTube API key
3. **Add Your First Playlist**: Click "Add Playlist" in My Courses
4. **Start Learning**: Mark videos as watched, add notes, and track your progress

### Adding a YouTube Playlist

1. Navigate to "My Courses"
2. Click "Add Playlist"
3. Paste the YouTube playlist URL
4. Select a category (Frontend, Backend, DSA, AI/ML, Personal Growth, or General)
5. Click "Add Playlist"

The app will automatically fetch all videos, thumbnails, and durations.

### Tracking Progress

- Mark videos as **Watched** to track completion
- Flag videos as **To Watch** for your watchlist
- Mark videos as **Important** for quick reference
- View progress bars for each playlist
- Check your dashboard for overall statistics

### Adding Study Resources

1. Navigate to "Study Resources"
2. Click "Add Resource"
3. Fill in title, description, URL, type, and tags
4. Click "Add Resource"

Resource types include:
- Telegram channels
- PDF documents
- GitHub repositories
- Articles
- General websites

### Taking Notes

Notes are automatically linked to videos. While watching a video in My Courses, you can add notes that will be saved and accessible from the Notes section.

## Project Structure

```
src/
├── components/          # React components
│   ├── Auth.tsx        # Authentication UI
│   ├── Dashboard.tsx   # Main dashboard
│   ├── MyCourses.tsx   # Playlist management
│   ├── Notes.tsx       # Notes viewer
│   ├── ProgressBar.tsx # Progress visualization
│   ├── ResourceCard.tsx # Resource display
│   ├── Settings.tsx    # App settings
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── StudyResources.tsx # Resources hub
│   ├── TelegramLinks.tsx # Telegram channels
│   └── VideoCard.tsx   # Video display card
├── contexts/           # React contexts
│   ├── AuthContext.tsx # Authentication state
│   └── ThemeContext.tsx # Dark mode state
├── lib/               # Utility libraries
│   ├── database.types.ts # TypeScript types
│   ├── supabase.ts   # Supabase client
│   └── youtube.ts    # YouTube API integration
├── App.tsx           # Main app component
├── index.css         # Global styles
└── main.tsx         # App entry point
```

## Database Schema

### Tables

- **profiles**: User profile information and streak data
- **playlists**: YouTube playlist metadata
- **videos**: Individual video information and watch status
- **notes**: User notes linked to videos
- **resources**: Study resources and links
- **study_sessions**: Daily study activity tracking

### Security

All tables are protected with Row Level Security (RLS) policies ensuring users can only access their own data.

## Features in Detail

### Smart Progress Tracking

- Automatic calculation of watched videos
- Total study time computation based on video durations
- Weekly activity visualization
- Streak tracking with last activity date
- Progress percentages for each playlist

### Category Organization

Organize your playlists into categories:
- Frontend Development
- Backend Development
- Data Structures & Algorithms (DSA)
- AI/ML
- Personal Growth
- General

### Search and Filter

- Search playlists by title or description
- Filter by category
- Search resources by title, description, or tags
- Search notes by content

### Dark Mode

Toggle between light and dark themes with a single click. Theme preference is saved to localStorage.

## Development

### Build for Production

```bash
npm run build
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Future Enhancements

Potential features for future versions:
- AI-powered study recommendations
- Chrome extension for quick video saves
- Export progress reports as PDF
- Gamification with achievements and badges
- Study timer and pomodoro integration
- Collaborative study groups
- Mobile app version

## Contributing

This is a personal learning management tool. Feel free to fork and customize for your own needs.

## License

MIT License - feel free to use this project for personal or educational purposes.

## Support

For issues or questions:
1. Check the Settings page for setup instructions
2. Verify your YouTube API key is correct
3. Ensure the database migration has been run
4. Check the browser console for any errors

## Acknowledgments

- Built with React and Vite
- Styled with Tailwind CSS
- Icons by Lucide React
- Backend powered by Supabase
- YouTube integration via YouTube Data API v3
