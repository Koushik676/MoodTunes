import { useQuery } from "@tanstack/react-query";
import { Music, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Playlist } from "@shared/schema";
import { getEmotionConfig } from "@/lib/emotions";

export default function Playlists() {
  const { data: playlists, isLoading } = useQuery<Playlist[]>({
    queryKey: ['/api/playlists'],
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-['Poppins'] text-4xl font-bold">Your Playlists</h1>
          <p className="text-muted-foreground mt-1">
            {playlists?.length || 0} playlists created
          </p>
        </div>
        <Button data-testid="button-create-playlist">
          <Plus className="w-4 h-4 mr-2" />
          Create Playlist
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardContent className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : playlists && playlists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {playlists.map((playlist) => {
            const emotionConfig = playlist.emotion ? getEmotionConfig(playlist.emotion as any) : null;
            
            return (
              <Card 
                key={playlist.id} 
                className="hover-elevate cursor-pointer transition-all"
                data-testid={`card-playlist-${playlist.id}`}
              >
                <div 
                  className="h-48 flex items-center justify-center text-6xl"
                  style={{
                    background: emotionConfig 
                      ? `linear-gradient(135deg, hsl(${emotionConfig.colorHsl}) 0%, hsl(var(--primary)) 100%)`
                      : 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--chart-2)) 100%)',
                  }}
                >
                  {emotionConfig ? emotionConfig.icon : '🎵'}
                </div>
                <CardContent className="p-4">
                  <h3 
                    className="font-semibold text-lg mb-1" 
                    data-testid={`text-playlist-name-${playlist.id}`}
                  >
                    {playlist.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {playlist.emotion ? `${emotionConfig?.label} mood` : 'Custom playlist'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Created {new Date(playlist.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-20 text-center">
            <Music className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="font-['Poppins'] text-3xl font-bold mb-3">
              No Playlists Yet
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto mb-6">
              Create your first playlist to organize your favorite tracks
            </p>
            <Button data-testid="button-create-first-playlist">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Playlist
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
