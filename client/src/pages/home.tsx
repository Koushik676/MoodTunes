import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Camera, Music2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmotionDetector } from "@/components/emotion-detector";
import { MusicCard } from "@/components/music-card";
import { getEmotionConfig } from "@/lib/emotions";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { EmotionType, SpotifyTrack } from "@shared/schema";

export default function Home() {
  const [showDetector, setShowDetector] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionType | null>(null);
  const { toast } = useToast();

  // Fetch recent emotion history
  const { data: recentEmotions, isLoading: emotionsLoading } = useQuery<any[]>({
    queryKey: ['/api/emotions/recent'],
  });

  // Fetch recommendations based on current emotion
  const { data: recommendations, isLoading: recommendationsLoading } = useQuery<SpotifyTrack[]>({
    queryKey: ['/api/recommendations', currentEmotion],
    enabled: !!currentEmotion,
  });

  // Fetch user's favorites
  const { data: favorites } = useQuery<any[]>({
    queryKey: ['/api/favorites'],
  });

  const saveEmotionMutation = useMutation({
    mutationFn: async (data: { emotion: EmotionType; confidence: number }) => {
      return apiRequest('POST', '/api/emotions', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/emotions/recent'] });
    },
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async (data: { track: SpotifyTrack; isFavorite: boolean }) => {
      if (data.isFavorite) {
        return apiRequest('DELETE', `/api/favorites/${data.track.id}`, undefined);
      } else {
        return apiRequest('POST', '/api/favorites', {
          spotifyTrackId: data.track.id,
          trackName: data.track.name,
          artistName: data.track.artists,
          albumImage: data.track.albumImage,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
    },
  });

  const handleEmotionDetected = (emotion: EmotionType, confidence: number) => {
    setCurrentEmotion(emotion);
    setShowDetector(false);
    saveEmotionMutation.mutate({ emotion, confidence });
  };

  const handleToggleFavorite = (track: SpotifyTrack) => {
    const isFavorite = favorites?.some(f => f.spotifyTrackId === track.id);
    toggleFavoriteMutation.mutate({ track, isFavorite });
  };

  const emotionConfig = currentEmotion ? getEmotionConfig(currentEmotion) : null;

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div 
        className="relative rounded-xl p-8 md:p-12 overflow-hidden"
        style={{
          background: emotionConfig 
            ? `linear-gradient(135deg, hsl(${emotionConfig.colorHsl}) 0%, hsl(var(--primary)) 100%)`
            : 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--chart-2)) 100%)',
        }}
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="font-['Poppins'] text-4xl md:text-5xl font-bold text-white mb-4">
            {currentEmotion ? `You're feeling ${getEmotionConfig(currentEmotion).label}` : 'How are you feeling today?'}
          </h1>
          <p className="text-white/90 text-lg mb-6">
            {currentEmotion 
              ? `Here are some ${getEmotionConfig(currentEmotion).label.toLowerCase()} vibes for you`
              : 'Let us detect your mood and find the perfect music for you'
            }
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => setShowDetector(true)}
            data-testid="button-detect-mood"
          >
            <Camera className="w-5 h-5 mr-2" />
            {currentEmotion ? 'Change Mood' : 'Detect My Mood'}
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-20 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* Recommendations */}
      {currentEmotion && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="font-['Poppins'] text-2xl font-bold">
              Recommended for Your Mood
            </h2>
          </div>

          {recommendationsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[...Array(10)].map((_, i) => (
                <Card key={i}>
                  <Skeleton className="aspect-square w-full" />
                  <CardContent className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : recommendations && recommendations.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {recommendations.map((track) => (
                <MusicCard
                  key={track.id}
                  track={track}
                  isFavorite={favorites?.some(f => f.spotifyTrackId === track.id)}
                  onToggleFavorite={() => handleToggleFavorite(track)}
                  onPlay={() => toast({ title: "Playing", description: `Playing ${track.name}` })}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Music2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No recommendations yet</h3>
                <p className="text-muted-foreground">
                  We're finding the perfect tracks for your mood
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Recent Emotions */}
      {!emotionsLoading && recentEmotions && recentEmotions.length > 0 && (
        <div>
          <h2 className="font-['Poppins'] text-2xl font-bold mb-6">
            Recent Moods
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {recentEmotions.slice(0, 6).map((emotion: any) => {
              const config = getEmotionConfig(emotion.emotion);
              return (
                <Card 
                  key={emotion.id}
                  className="hover-elevate cursor-pointer transition-all"
                  onClick={() => setCurrentEmotion(emotion.emotion)}
                  data-testid={`card-recent-emotion-${emotion.id}`}
                >
                  <CardContent className="p-4 text-center">
                    <div 
                      className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-2xl"
                      style={{ backgroundColor: config.color }}
                    >
                      {config.icon}
                    </div>
                    <p className="font-medium text-sm">{config.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(emotion.detectedAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate cursor-pointer" onClick={() => window.location.href = '/search'}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music2 className="w-5 h-5" />
              Search Music
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Find your favorite songs and artists
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={() => window.location.href = '/favorites'}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music2 className="w-5 h-5" />
              Your Favorites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {favorites?.length || 0} tracks saved
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer" onClick={() => window.location.href = '/settings'}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music2 className="w-5 h-5" />
              Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Set your favorite artists and languages
            </p>
          </CardContent>
        </Card>
      </div>

      {showDetector && (
        <EmotionDetector
          onEmotionDetected={handleEmotionDetected}
          onClose={() => setShowDetector(false)}
        />
      )}
    </div>
  );
}
