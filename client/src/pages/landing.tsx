import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Music, Camera, Heart, Search, TrendingUp, Shield } from "lucide-react";
import heroBackground from "@assets/generated_images/Hero_gradient_background_mesh_28b1b125.png";
import heroIllustration from "@assets/generated_images/Person_with_headphones_and_emotions_32405edf.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 8, 8, 0.7), rgba(12, 8, 8, 0.85)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="flex justify-center mb-8">
            <img 
              src={heroIllustration} 
              alt="Music and emotions" 
              className="w-48 h-48 md:w-64 md:h-64 object-contain"
            />
          </div>
          
          <h1 className="font-['Poppins'] text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Music That Matches
            <br />
            <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
              Your Mood
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let our emotion detection technology understand how you feel and discover the perfect soundtrack for your moment
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary/90 backdrop-blur-sm border border-primary-border"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-get-started"
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to discover music that resonates with your emotions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="hover-elevate transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-chart-5 to-primary rounded-full flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-['Poppins'] text-2xl font-semibold mb-3">Detect Your Mood</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our AI analyzes your facial expressions through your webcam to understand how you're feeling
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-chart-2 rounded-full flex items-center justify-center">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-['Poppins'] text-2xl font-semibold mb-3">Get Recommendations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive curated song suggestions from Spotify that perfectly match your emotional state
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-chart-2 to-chart-3 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-['Poppins'] text-2xl font-semibold mb-3">Save & Discover</h3>
              <p className="text-muted-foreground leading-relaxed">
                Build your personalized playlists and explore music based on your favorite artists and languages
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-4">
              Advanced Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a personalized music experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Smart Search",
                description: "Find any song, artist, or album instantly",
              },
              {
                icon: TrendingUp,
                title: "Emotion Analytics",
                description: "Track your mood patterns and music preferences over time",
              },
              {
                icon: Shield,
                title: "Privacy First",
                description: "Your emotion data stays private and secure",
              },
              {
                icon: Music,
                title: "Custom Playlists",
                description: "Create and organize playlists based on any mood",
              },
              {
                icon: Heart,
                title: "Favorite Artists",
                description: "Filter recommendations by your preferred singers",
              },
              {
                icon: Camera,
                title: "Language Selection",
                description: "Choose music in your preferred language",
              },
            ].map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Sound?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands discovering music that truly resonates
          </p>
          <Button
            size="lg"
            className="text-lg px-10 py-6"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-cta-login"
          >
            Start Listening Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 MoodTune. Discover music that matches your emotions.</p>
        </div>
      </footer>
    </div>
  );
}
