import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserPreferences } from "@shared/schema";

const POPULAR_LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Italian', 
  'Portuguese', 'Japanese', 'Korean', 'Mandarin', 'Hindi',
  'Arabic', 'Russian', 'Turkish', 'Dutch', 'Swedish'
];

const POPULAR_GENRES = [
  'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Jazz', 'Classical',
  'Electronic', 'Country', 'Indie', 'Metal', 'Folk', 'Reggae',
  'Blues', 'Latin', 'K-Pop', 'Anime'
];

export default function Settings() {
  const { toast } = useToast();
  const [newArtist, setNewArtist] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const { data: preferences, isLoading } = useQuery<UserPreferences>({
    queryKey: ['/api/preferences'],
  });

  // Hydrate state from fetched preferences
  useEffect(() => {
    if (preferences) {
      setSelectedLanguages(preferences.preferredLanguages || []);
      setSelectedGenres(preferences.preferredGenres || []);
    }
  }, [preferences]);

  const updatePreferencesMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('PUT', '/api/preferences', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/preferences'] });
      toast({
        title: "Preferences Updated",
        description: "Your music preferences have been saved",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update preferences",
        variant: "destructive",
      });
    },
  });

  const handleAddArtist = () => {
    if (newArtist.trim()) {
      const currentArtists = preferences?.favoriteArtists || [];
      if (!currentArtists.includes(newArtist.trim())) {
        updatePreferencesMutation.mutate({
          favoriteArtists: [...currentArtists, newArtist.trim()],
        });
      }
      setNewArtist("");
    }
  };

  const handleRemoveArtist = (artist: string) => {
    const currentArtists = preferences?.favoriteArtists || [];
    updatePreferencesMutation.mutate({
      favoriteArtists: currentArtists.filter(a => a !== artist),
    });
  };

  const toggleLanguage = (language: string) => {
    const newLanguages = selectedLanguages.includes(language)
      ? selectedLanguages.filter(l => l !== language)
      : [...selectedLanguages, language];
    setSelectedLanguages(newLanguages);
  };

  const toggleGenre = (genre: string) => {
    const newGenres = selectedGenres.includes(genre)
      ? selectedGenres.filter(g => g !== genre)
      : [...selectedGenres, genre];
    setSelectedGenres(newGenres);
  };

  const handleSavePreferences = () => {
    const currentArtists = preferences?.favoriteArtists || [];
    updatePreferencesMutation.mutate({
      favoriteArtists: currentArtists,
      preferredLanguages: selectedLanguages,
      preferredGenres: selectedGenres,
    });
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="font-['Poppins'] text-4xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Customize your music recommendations
        </p>
      </div>

      {/* Favorite Artists */}
      <Card>
        <CardHeader>
          <CardTitle>Favorite Artists</CardTitle>
          <CardDescription>
            Add your favorite singers and artists to get better recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter artist name..."
              value={newArtist}
              onChange={(e) => setNewArtist(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddArtist()}
              data-testid="input-artist-name"
            />
            <Button 
              onClick={handleAddArtist}
              data-testid="button-add-artist"
            >
              Add
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {preferences?.favoriteArtists && preferences.favoriteArtists.length > 0 ? (
              preferences.favoriteArtists.map((artist) => (
                <Badge
                  key={artist}
                  variant="secondary"
                  className="text-sm py-2 px-3"
                  data-testid={`badge-artist-${artist}`}
                >
                  {artist}
                  <button
                    onClick={() => handleRemoveArtist(artist)}
                    className="ml-2 hover:text-destructive"
                    data-testid={`button-remove-artist-${artist}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No favorite artists added yet
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Preferred Languages */}
      <Card>
        <CardHeader>
          <CardTitle>Preferred Languages</CardTitle>
          <CardDescription>
            Select the languages you want to hear music in
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {POPULAR_LANGUAGES.map((language) => (
              <Badge
                key={language}
                variant={selectedLanguages.includes(language) ? "default" : "outline"}
                className="cursor-pointer hover-elevate text-sm py-2 px-3"
                onClick={() => toggleLanguage(language)}
                data-testid={`badge-language-${language}`}
              >
                {language}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preferred Genres */}
      <Card>
        <CardHeader>
          <CardTitle>Preferred Genres</CardTitle>
          <CardDescription>
            Choose your favorite music genres
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {POPULAR_GENRES.map((genre) => (
              <Badge
                key={genre}
                variant={selectedGenres.includes(genre) ? "default" : "outline"}
                className="cursor-pointer hover-elevate text-sm py-2 px-3"
                onClick={() => toggleGenre(genre)}
                data-testid={`badge-genre-${genre}`}
              >
                {genre}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          size="lg"
          onClick={handleSavePreferences}
          disabled={updatePreferencesMutation.isPending}
          data-testid="button-save-preferences"
        >
          <Save className="w-4 h-4 mr-2" />
          {updatePreferencesMutation.isPending ? 'Saving...' : 'Save Preferences'}
        </Button>
      </div>
    </div>
  );
}
