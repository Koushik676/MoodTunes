// Reference: Replit Auth blueprint and PostgreSQL database blueprint
import {
  users,
  userPreferences,
  emotionHistory,
  favorites,
  playlists,
  playlistTracks,
  type User,
  type UpsertUser,
  type UserPreferences,
  type InsertUserPreferences,
  type EmotionHistory,
  type InsertEmotionHistory,
  type Favorite,
  type InsertFavorite,
  type Playlist,
  type InsertPlaylist,
  type PlaylistTrack,
  type InsertPlaylistTrack,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // User preferences
  getUserPreferences(userId: string): Promise<UserPreferences | undefined>;
  upsertUserPreferences(userId: string, preferences: InsertUserPreferences): Promise<UserPreferences>;

  // Emotion history
  addEmotionHistory(userId: string, emotion: InsertEmotionHistory): Promise<EmotionHistory>;
  getEmotionHistory(userId: string, limit?: number): Promise<EmotionHistory[]>;
  getRecentEmotions(userId: string, limit?: number): Promise<EmotionHistory[]>;

  // Favorites
  getFavorites(userId: string): Promise<Favorite[]>;
  addFavorite(userId: string, favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(userId: string, spotifyTrackId: string): Promise<void>;
  isFavorite(userId: string, spotifyTrackId: string): Promise<boolean>;

  // Playlists
  getPlaylists(userId: string): Promise<Playlist[]>;
  getPlaylist(id: string): Promise<Playlist | undefined>;
  createPlaylist(userId: string, playlist: InsertPlaylist): Promise<Playlist>;
  deletePlaylist(id: string): Promise<void>;

  // Playlist tracks
  getPlaylistTracks(playlistId: string): Promise<PlaylistTrack[]>;
  addTrackToPlaylist(playlistId: string, track: InsertPlaylistTrack): Promise<PlaylistTrack>;
  removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // User preferences
  async getUserPreferences(userId: string): Promise<UserPreferences | undefined> {
    const [prefs] = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.userId, userId));
    return prefs;
  }

  async upsertUserPreferences(
    userId: string,
    preferences: InsertUserPreferences
  ): Promise<UserPreferences> {
    const existing = await this.getUserPreferences(userId);

    if (existing) {
      const [updated] = await db
        .update(userPreferences)
        .set({
          ...preferences,
          updatedAt: new Date(),
        })
        .where(eq(userPreferences.userId, userId))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userPreferences)
        .values({
          userId,
          ...preferences,
        })
        .returning();
      return created;
    }
  }

  // Emotion history
  async addEmotionHistory(
    userId: string,
    emotion: InsertEmotionHistory
  ): Promise<EmotionHistory> {
    const [result] = await db
      .insert(emotionHistory)
      .values({
        userId,
        ...emotion,
      })
      .returning();
    return result;
  }

  async getEmotionHistory(userId: string, limit = 100): Promise<EmotionHistory[]> {
    return await db
      .select()
      .from(emotionHistory)
      .where(eq(emotionHistory.userId, userId))
      .orderBy(desc(emotionHistory.detectedAt))
      .limit(limit);
  }

  async getRecentEmotions(userId: string, limit = 6): Promise<EmotionHistory[]> {
    return await db
      .select()
      .from(emotionHistory)
      .where(eq(emotionHistory.userId, userId))
      .orderBy(desc(emotionHistory.detectedAt))
      .limit(limit);
  }

  // Favorites
  async getFavorites(userId: string): Promise<Favorite[]> {
    return await db
      .select()
      .from(favorites)
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.addedAt));
  }

  async addFavorite(userId: string, favorite: InsertFavorite): Promise<Favorite> {
    const [result] = await db
      .insert(favorites)
      .values({
        userId,
        ...favorite,
      })
      .returning();
    return result;
  }

  async removeFavorite(userId: string, spotifyTrackId: string): Promise<void> {
    await db
      .delete(favorites)
      .where(
        and(
          eq(favorites.userId, userId),
          eq(favorites.spotifyTrackId, spotifyTrackId)
        )
      );
  }

  async isFavorite(userId: string, spotifyTrackId: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(favorites)
      .where(
        and(
          eq(favorites.userId, userId),
          eq(favorites.spotifyTrackId, spotifyTrackId)
        )
      )
      .limit(1);
    return !!result;
  }

  // Playlists
  async getPlaylists(userId: string): Promise<Playlist[]> {
    return await db
      .select()
      .from(playlists)
      .where(eq(playlists.userId, userId))
      .orderBy(desc(playlists.createdAt));
  }

  async getPlaylist(id: string): Promise<Playlist | undefined> {
    const [playlist] = await db
      .select()
      .from(playlists)
      .where(eq(playlists.id, id));
    return playlist;
  }

  async createPlaylist(userId: string, playlist: InsertPlaylist): Promise<Playlist> {
    const [result] = await db
      .insert(playlists)
      .values({
        userId,
        ...playlist,
      })
      .returning();
    return result;
  }

  async deletePlaylist(id: string): Promise<void> {
    await db.delete(playlists).where(eq(playlists.id, id));
  }

  // Playlist tracks
  async getPlaylistTracks(playlistId: string): Promise<PlaylistTrack[]> {
    return await db
      .select()
      .from(playlistTracks)
      .where(eq(playlistTracks.playlistId, playlistId))
      .orderBy(desc(playlistTracks.addedAt));
  }

  async addTrackToPlaylist(
    playlistId: string,
    track: InsertPlaylistTrack
  ): Promise<PlaylistTrack> {
    const [result] = await db
      .insert(playlistTracks)
      .values({
        playlistId,
        ...track,
      })
      .returning();
    return result;
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void> {
    await db
      .delete(playlistTracks)
      .where(
        and(
          eq(playlistTracks.playlistId, playlistId),
          eq(playlistTracks.id, trackId)
        )
      );
  }
}

export const storage = new DatabaseStorage();
