import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Search as SearchIcon, Music2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MusicCard } from "@/components/music-card";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { SpotifyTrack } from "@shared/schema";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const { toast } = useToast();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: searchResults, isLoading } = useQuery<SpotifyTrack[]>({
    queryKey: ['/api/search', debouncedQuery],
    enabled: debouncedQuery.length > 2,
  });

  const { data: favorites } = useQuery<any[]>({
    queryKey: ['/api/favorites'],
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

  const handleToggleFavorite = (track: SpotifyTrack) => {
    const isFavorite = favorites?.some(f => f.spotifyTrackId === track.id);
    toggleFavoriteMutation.mutate({ track, isFavorite });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-3xl">
        <h1 className="font-['Poppins'] text-4xl font-bold mb-2">Search</h1>
        <p className="text-muted-foreground mb-6">
          Find your favorite songs, artists, and albums
        </p>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for songs, artists, or albums..."
            className="pl-10 h-12 text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search"
          />
        </div>
      </div>

      {searchQuery.length > 0 && searchQuery.length <= 2 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            Type at least 3 characters to search
          </p>
        </div>
      )}

      {debouncedQuery.length > 2 && (
        <div>
          <h2 className="font-['Poppins'] text-2xl font-bold mb-6">
            Search Results for "{debouncedQuery}"
          </h2>

          {isLoading ? (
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
          ) : searchResults && searchResults.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {searchResults.map((track) => (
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
                <h3 className="text-xl font-semibold mb-2">No results found</h3>
                <p className="text-muted-foreground">
                  Try a different search term
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {searchQuery.length === 0 && (
        <div className="text-center py-20">
          <SearchIcon className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
          <h2 className="font-['Poppins'] text-3xl font-bold mb-3">
            Search for Music
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Start typing to discover songs, artists, and albums from Spotify
          </p>
        </div>
      )}
    </div>
  );
}
