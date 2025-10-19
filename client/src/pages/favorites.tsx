import { useQuery, useMutation } from "@tanstack/react-query";
import { Heart, Music2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MusicCard } from "@/components/music-card";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Favorite } from "@shared/schema";

export default function Favorites() {
  const { toast } = useToast();
  
  const { data: favorites, isLoading } = useQuery<Favorite[]>({
    queryKey: ['/api/favorites'],
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: async (spotifyTrackId: string) => {
      return apiRequest('DELETE', `/api/favorites/${spotifyTrackId}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
      toast({ title: "Removed", description: "Track removed from favorites" });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Heart className="w-8 h-8 text-chart-2" />
        <div>
          <h1 className="font-['Poppins'] text-4xl font-bold">Your Favorites</h1>
          <p className="text-muted-foreground mt-1">
            {favorites?.length || 0} tracks saved
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(8)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="aspect-square w-full" />
              <CardContent className="p-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : favorites && favorites.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {favorites.map((favorite) => (
            <MusicCard
              key={favorite.id}
              track={{
                id: favorite.spotifyTrackId,
                name: favorite.trackName,
                artists: favorite.artistName,
                album: '',
                albumImage: favorite.albumImage || '',
                uri: `spotify:track:${favorite.spotifyTrackId}`,
              }}
              isFavorite={true}
              onToggleFavorite={() => removeFavoriteMutation.mutate(favorite.spotifyTrackId)}
              onPlay={() => toast({ title: "Playing", description: `Playing ${favorite.trackName}` })}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-20 text-center">
            <Heart className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="font-['Poppins'] text-3xl font-bold mb-3">
              No Favorites Yet
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto mb-6">
              Start exploring music and save your favorite tracks
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
