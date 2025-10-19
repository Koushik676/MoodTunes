import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { EmotionHistory } from "@shared/schema";
import { getEmotionConfig } from "@/lib/emotions";

export default function History() {
  const { data: emotions, isLoading } = useQuery<EmotionHistory[]>({
    queryKey: ['/api/emotions/history'],
  });

  // Group emotions by date
  const groupedEmotions = emotions?.reduce((acc, emotion) => {
    const date = new Date(emotion.detectedAt).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(emotion);
    return acc;
  }, {} as Record<string, EmotionHistory[]>);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="w-8 h-8 text-primary" />
        <div>
          <h1 className="font-['Poppins'] text-4xl font-bold">Emotion History</h1>
          <p className="text-muted-foreground mt-1">
            Track your mood patterns over time
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[...Array(3)].map((_, j) => (
                    <Skeleton key={j} className="h-20 w-full" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : groupedEmotions && Object.keys(groupedEmotions).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedEmotions).map(([date, dayEmotions]) => (
            <Card key={date}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {date}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dayEmotions.map((emotion) => {
                    const config = getEmotionConfig(emotion.emotion as any);
                    return (
                      <div
                        key={emotion.id}
                        className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover-elevate transition-all"
                        data-testid={`card-emotion-${emotion.id}`}
                      >
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                          style={{ backgroundColor: config.color }}
                        >
                          {config.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold" data-testid={`text-emotion-label-${emotion.id}`}>
                            {config.label}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {config.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium" data-testid={`text-confidence-${emotion.id}`}>
                            {emotion.confidence}% confident
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(emotion.detectedAt).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-20 text-center">
            <TrendingUp className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="font-['Poppins'] text-3xl font-bold mb-3">
              No Emotion History
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Start detecting your emotions to see your mood patterns over time
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
