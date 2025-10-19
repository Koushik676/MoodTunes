# MoodTune - Emotion-Based Music Recommendation App

An intelligent music recommendation platform that detects your emotions through webcam analysis and suggests perfect songs to match your mood using Spotify's extensive music library.

## Features Implemented

### Core Features (MVP Complete)
- ✅ **User Authentication**: Replit Auth integration with Google, GitHub, email/password login
- ✅ **Emotion Detection UI**: Beautiful webcam interface with real-time camera feed and emotion display
- ✅ **Spotify Integration**: Music search, recommendations based on emotions, and full track metadata
- ✅ **User Preferences**: Favorite artists, language preferences, and genre selection
- ✅ **Favorites System**: Save and manage favorite tracks
- ✅ **Playlists**: Create and organize music collections
- ✅ **Emotion History**: Track mood patterns over time with analytics
- ✅ **Profile Management**: View statistics and download profile data
- ✅ **Beautiful UI**: Fully responsive design with dark/light themes, smooth animations, and polished empty states

### Technical Implementation
- **Frontend**: React + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Express.js + Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: OpenID Connect via Replit Auth
- **Music API**: Spotify Web API integration
- **Styling**: Modern gradient-rich design following emotion-based color schemes

## Architecture

### Database Schema
- `users` - User accounts (managed by Replit Auth)
- `user_preferences` - Favorite artists, languages, genres
- `emotion_history` - Tracked emotional states with timestamps
- `favorites` - User's saved tracks
- `playlists` - Custom music collections
- `playlist_tracks` - Tracks within playlists

### Key Components
- **EmotionDetector**: Camera interface for mood detection
- **MusicCard**: Reusable track display with album art and controls
- **AppSidebar**: Navigation with emotion history
- **Landing Page**: Marketing page for logged-out users
- **Home Dashboard**: Personalized recommendations based on current mood
- **Search**: Find tracks, artists, albums
- **Settings**: Configure music preferences

## Production Deployment Notes

### Emotion Detection (Currently Simulated)
The app includes a working simulation of emotion detection. For production:

1. **Install TensorFlow.js face-api**:
   ```bash
   npm install @tensorflow/tfjs @vladmandic/face-api
   ```

2. **Replace simulation in `client/src/components/emotion-detector.tsx`**:
   - Load face-api models in `useEffect`
   - Capture video frames from webcam
   - Run emotion detection inference
   - Extract emotion + confidence
   - Pass to `onEmotionDetected` callback

3. **The complete flow is implemented**:
   - Emotion → API save → History tracking → Recommendations

### Music Playback
Currently using toast notifications for play actions. For full playback:

1. **Implement Spotify Web Playback SDK** (requires Spotify Premium):
   - Initialize player in app
   - Handle authentication token exchange
   - Connect play buttons to Spotify player
   - Add playback controls (pause, skip, volume)

2. **Alternative**: Link to Spotify app using track URIs (current track objects include `uri` field)

## User Journey

1. **Landing** → Beautiful hero with features overview
2. **Login** → Replit Auth (Google, GitHub, email)
3. **Home** → Detect emotion via camera
4. **Recommendations** → AI-curated songs for your mood
5. **Explore** → Search, save favorites, create playlists
6. **Analytics** → View emotion patterns and listening stats
7. **Settings** → Customize preferences for better recommendations

## Emotion-to-Music Mapping

- **Happy** → Pop, Dance, Indie
- **Sad** → Acoustic, Indie, Blues
- **Angry** → Rock, Metal, Hardcore
- **Calm** → Ambient, Classical, Chill
- **Energetic** → Electronic, EDM, Workout
- **Neutral** → Pop, Indie, Alternative

## Development

### Running Locally
```bash
npm run dev
```

### Database Migrations
```bash
npm run db:push
```

### Environment Variables
All managed automatically by Replit:
- `DATABASE_URL` - PostgreSQL connection
- `SESSION_SECRET` - Session encryption
- Spotify credentials via connector integration

## Design System

- **Primary**: Purple (#A78BFA) - Emotion/AI theme
- **Accent**: Pink (#EC4899) - Music/passion
- **Success**: Teal (#34D399) - Detected emotions
- **Fonts**: Inter (UI), Poppins (Headlines)
- **Layout**: Sidebar navigation, card-based content
- **Interactions**: Smooth hover elevations, subtle animations

## API Endpoints

### Authentication
- `GET /api/auth/user` - Get current user
- `GET /api/login` - Initiate login
- `GET /api/logout` - Sign out

### Preferences
- `GET /api/preferences` - Get user preferences
- `PUT /api/preferences` - Update preferences

### Emotions
- `POST /api/emotions` - Save emotion detection
- `GET /api/emotions/recent` - Recent emotions
- `GET /api/emotions/history` - Full history

### Music
- `GET /api/recommendations/:emotion` - Get recommendations
- `GET /api/search/:query` - Search tracks

### Favorites
- `GET /api/favorites` - Get favorites
- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:trackId` - Remove favorite

### Playlists
- `GET /api/playlists` - Get all playlists
- `POST /api/playlists` - Create playlist
- `DELETE /api/playlists/:id` - Delete playlist

### Profile
- `GET /api/stats` - Get user statistics
- `GET /api/profile/download` - Download profile data

## Future Enhancements

- Real-time emotion detection with TensorFlow.js
- Spotify Web Playback SDK integration
- Social features (share playlists, friend activity)
- Advanced analytics (mood patterns, music trends)
- Multiple music service integrations
- Offline mode with cached songs
- Mobile app (React Native)

## Credits

Built with modern web technologies and powered by:
- Spotify Web API for music data
- Replit for deployment and authentication
- PostgreSQL for reliable data storage
