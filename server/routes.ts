// Reference: Replit Auth blueprint
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { getUncachableSpotifyClient } from "./spotify";
import { insertEmotionHistorySchema, insertUserPreferencesSchema, insertFavoriteSchema } from "@shared/schema";
import type { SpotifyTrack, EmotionType } from "@shared/schema";

// Emotion to genre mapping
const emotionToGenres: Record<EmotionType, string[]> = {
  happy: ['pop', 'dance', 'indie', 'happy'],
  sad: ['acoustic', 'indie', 'sad', 'blues'],
  angry: ['rock', 'metal', 'hardcore', 'punk'],
  calm: ['ambient', 'classical', 'chill', 'study'],
  energetic: ['electronic', 'edm', 'workout', 'party'],
  neutral: ['pop', 'indie', 'alternative'],
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Preferences routes
  app.get('/api/preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let prefs = await storage.getUserPreferences(userId);
      
      if (!prefs) {
        prefs = await storage.upsertUserPreferences(userId, {
          favoriteArtists: [],
          preferredLanguages: [],
          preferredGenres: [],
        });
      }
      
      res.json(prefs);
    } catch (error) {
      console.error("Error fetching preferences:", error);
      res.status(500).json({ message: "Failed to fetch preferences" });
    }
  });

  app.put('/api/preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertUserPreferencesSchema.parse(req.body);
      const prefs = await storage.upsertUserPreferences(userId, validated);
      res.json(prefs);
    } catch (error) {
      console.error("Error updating preferences:", error);
      res.status(400).json({ message: "Invalid preferences data" });
    }
  });

  // Emotion history routes
  app.post('/api/emotions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertEmotionHistorySchema.parse(req.body);
      const emotion = await storage.addEmotionHistory(userId, validated);
      res.json(emotion);
    } catch (error) {
      console.error("Error saving emotion:", error);
      res.status(400).json({ message: "Invalid emotion data" });
    }
  });

  app.get('/api/emotions/recent', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const emotions = await storage.getRecentEmotions(userId, 6);
      res.json(emotions);
    } catch (error) {
      console.error("Error fetching recent emotions:", error);
      res.status(500).json({ message: "Failed to fetch emotions" });
    }
  });

  app.get('/api/emotions/history', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const emotions = await storage.getEmotionHistory(userId, 100);
      res.json(emotions);
    } catch (error) {
      console.error("Error fetching emotion history:", error);
      res.status(500).json({ message: "Failed to fetch history" });
    }
  });

  // Spotify recommendations based on emotion
  app.get('/api/recommendations/:emotion?', isAuthenticated, async (req: any, res) => {
    try {
      const emotion = req.params.emotion as EmotionType || 'neutral';
      const userId = req.user.claims.sub;
      
      // Get user preferences
      const prefs = await storage.getUserPreferences(userId);
      
      // Get Spotify client
      const spotify = await getUncachableSpotifyClient();
      
      // Get seed genres based on emotion
      const seedGenres = emotionToGenres[emotion] || emotionToGenres.neutral;
      
      // Get recommendations
      const recommendations = await spotify.recommendations.get({
        seed_genres: seedGenres.slice(0, 2),
        limit: 20,
        target_valence: emotion === 'happy' ? 0.8 : emotion === 'sad' ? 0.2 : 0.5,
        target_energy: emotion === 'energetic' ? 0.9 : emotion === 'calm' ? 0.3 : 0.5,
      });

      const tracks: SpotifyTrack[] = recommendations.tracks.map(track => ({
        id: track.id,
        name: track.name,
        artists: track.artists.map(a => a.name).join(', '),
        album: track.album.name,
        albumImage: track.album.images[0]?.url || '',
        previewUrl: track.preview_url || undefined,
        uri: track.uri,
      }));

      res.json(tracks);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  // Search route
  app.get('/api/search/:query', isAuthenticated, async (req: any, res) => {
    try {
      const query = req.params.query;
      
      if (!query || query.length < 3) {
        return res.status(400).json({ message: "Query must be at least 3 characters" });
      }

      const spotify = await getUncachableSpotifyClient();
      const results = await spotify.search(query, ['track'], undefined, 20);

      const tracks: SpotifyTrack[] = results.tracks.items.map(track => ({
        id: track.id,
        name: track.name,
        artists: track.artists.map(a => a.name).join(', '),
        album: track.album.name,
        albumImage: track.album.images[0]?.url || '',
        previewUrl: track.preview_url || undefined,
        uri: track.uri,
      }));

      res.json(tracks);
    } catch (error) {
      console.error("Error searching:", error);
      res.status(500).json({ message: "Search failed" });
    }
  });

  // Favorites routes
  app.get('/api/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favs = await storage.getFavorites(userId);
      res.json(favs);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post('/api/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertFavoriteSchema.parse(req.body);
      const favorite = await storage.addFavorite(userId, validated);
      res.json(favorite);
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(400).json({ message: "Invalid favorite data" });
    }
  });

  app.delete('/api/favorites/:spotifyTrackId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { spotifyTrackId } = req.params;
      await storage.removeFavorite(userId, spotifyTrackId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  // Playlists routes
  app.get('/api/playlists', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const lists = await storage.getPlaylists(userId);
      res.json(lists);
    } catch (error) {
      console.error("Error fetching playlists:", error);
      res.status(500).json({ message: "Failed to fetch playlists" });
    }
  });

  app.get('/api/playlists/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const playlist = await storage.getPlaylist(id);
      if (!playlist) {
        return res.status(404).json({ message: "Playlist not found" });
      }
      res.json(playlist);
    } catch (error) {
      console.error("Error fetching playlist:", error);
      res.status(500).json({ message: "Failed to fetch playlist" });
    }
  });

  app.post('/api/playlists', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const playlist = await storage.createPlaylist(userId, req.body);
      res.json(playlist);
    } catch (error) {
      console.error("Error creating playlist:", error);
      res.status(400).json({ message: "Failed to create playlist" });
    }
  });

  app.delete('/api/playlists/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deletePlaylist(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting playlist:", error);
      res.status(500).json({ message: "Failed to delete playlist" });
    }
  });

  // Playlist tracks routes
  app.get('/api/playlists/:id/tracks', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const tracks = await storage.getPlaylistTracks(id);
      res.json(tracks);
    } catch (error) {
      console.error("Error fetching playlist tracks:", error);
      res.status(500).json({ message: "Failed to fetch tracks" });
    }
  });

  app.post('/api/playlists/:id/tracks', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const track = await storage.addTrackToPlaylist(id, req.body);
      res.json(track);
    } catch (error) {
      console.error("Error adding track to playlist:", error);
      res.status(400).json({ message: "Failed to add track" });
    }
  });

  app.delete('/api/playlists/:playlistId/tracks/:trackId', isAuthenticated, async (req: any, res) => {
    try {
      const { playlistId, trackId } = req.params;
      await storage.removeTrackFromPlaylist(playlistId, trackId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing track from playlist:", error);
      res.status(500).json({ message: "Failed to remove track" });
    }
  });

  // Statistics route
  app.get('/api/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const [favorites, playlists, emotions] = await Promise.all([
        storage.getFavorites(userId),
        storage.getPlaylists(userId),
        storage.getEmotionHistory(userId),
      ]);

      res.json({
        totalFavorites: favorites.length,
        totalPlaylists: playlists.length,
        totalScans: emotions.length,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Profile download route
  app.get('/api/profile/download', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const [user, preferences, emotions, favs, lists] = await Promise.all([
        storage.getUser(userId),
        storage.getUserPreferences(userId),
        storage.getEmotionHistory(userId),
        storage.getFavorites(userId),
        storage.getPlaylists(userId),
      ]);

      const profileData = {
        user,
        preferences,
        emotionHistory: emotions,
        favorites: favs,
        playlists: lists,
        exportDate: new Date().toISOString(),
      };

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename=moodtune-profile-${new Date().toISOString().split('T')[0]}.json`);
      res.json(profileData);
    } catch (error) {
      console.error("Error downloading profile:", error);
      res.status(500).json({ message: "Failed to download profile" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
