import { useQuery } from "@tanstack/react-query";
import { Download, Music, Heart, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/stats'],
  });

  const { data: favorites } = useQuery<any[]>({
    queryKey: ['/api/favorites'],
  });

  const { data: playlists } = useQuery<any[]>({
    queryKey: ['/api/playlists'],
  });

  const { data: emotionHistory } = useQuery<any[]>({
    queryKey: ['/api/emotions/history'],
  });

  const handleDownloadProfile = async () => {
    try {
      const response = await fetch('/api/profile/download');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `moodtune-profile-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Profile Downloaded",
        description: "Your profile data has been downloaded successfully",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download profile data",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
      <div className="p-6">
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <Avatar className="w-24 h-24">
              <AvatarImage src={user.profileImageUrl || undefined} />
              <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                {user.firstName?.[0] || user.email?.[0] || '?'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h1 className="font-['Poppins'] text-3xl font-bold mb-1" data-testid="text-profile-name">
                {user.firstName && user.lastName 
                  ? `${user.firstName} ${user.lastName}`
                  : user.firstName || user.email?.split('@')[0] || 'User'}
              </h1>
              <p className="text-muted-foreground mb-4" data-testid="text-profile-email">
                {user.email}
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={handleDownloadProfile}
                  data-testid="button-download-profile"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Profile Data
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.location.href = '/api/logout'}
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Favorites</CardTitle>
            <Heart className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-stat-favorites">
                {favorites?.length || 0}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Tracks saved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Playlists</CardTitle>
            <Music className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-stat-playlists">
                {playlists?.length || 0}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Created playlists
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emotion Scans</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-stat-scans">
                {emotionHistory?.length || 0}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Moods detected
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Member Since</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-member-since">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Join date
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Profile Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Account Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => window.location.href = '/settings'}
            data-testid="button-manage-preferences"
          >
            Manage Music Preferences
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => window.location.href = '/history'}
            data-testid="button-view-history"
          >
            View Emotion History
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
