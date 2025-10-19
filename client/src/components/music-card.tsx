import { Heart, Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { SpotifyTrack } from "@shared/schema";

interface MusicCardProps {
  track: SpotifyTrack;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPlay?: () => void;
}

export function MusicCard({ track, isFavorite, onToggleFavorite, onPlay }: MusicCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Card 
      className="group overflow-hidden hover-elevate transition-all duration-300 cursor-pointer"
      data-testid={`card-track-${track.id}`}
    >
      <div className="relative aspect-square">
        <img
          src={track.albumImage || '/placeholder-album.png'}
          alt={track.album}
          className={`w-full h-full object-cover transition-all duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button
            size="icon"
            className="w-14 h-14 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.();
            }}
            data-testid={`button-play-${track.id}`}
          >
            <Play className="w-6 h-6" fill="currentColor" />
          </Button>
        </div>

        {onToggleFavorite && (
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            data-testid={`button-favorite-${track.id}`}
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-chart-2 text-chart-2' : 'text-foreground'}`}
            />
          </Button>
        )}
      </div>

      <div className="p-4">
        <h3 
          className="font-semibold truncate mb-1" 
          title={track.name}
          data-testid={`text-track-name-${track.id}`}
        >
          {track.name}
        </h3>
        <p 
          className="text-sm text-muted-foreground truncate" 
          title={track.artists}
          data-testid={`text-artist-name-${track.id}`}
        >
          {track.artists}
        </p>
      </div>
    </Card>
  );
}
