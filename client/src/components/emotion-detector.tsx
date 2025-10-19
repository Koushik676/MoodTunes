import { useState, useEffect, useRef } from "react";
import { Camera, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getEmotionConfig, type EmotionType } from "@/lib/emotions";
import type { EmotionType as EmotionTypeSchema } from "@shared/schema";

interface EmotionDetectorProps {
  onEmotionDetected: (emotion: EmotionTypeSchema, confidence: number) => void;
  onClose: () => void;
}

export function EmotionDetector({ onEmotionDetected, onClose }: EmotionDetectorProps) {
  const [isDetecting, setIsDetecting] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionTypeSchema | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        } 
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermission(true);
      
      // Start emotion detection simulation after camera starts
      setTimeout(() => {
        simulateEmotionDetection();
      }, 2000);
    } catch (error) {
      console.error('Camera access denied:', error);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  /**
   * EMOTION DETECTION - Production Implementation
   * 
   * For production deployment, replace this simulation with TensorFlow.js face-api:
   * 
   * 1. Install: npm install @tensorflow/tfjs @vladmandic/face-api
   * 2. Load models in useEffect
   * 3. Capture video frames and run inference
   * 4. Extract emotion from face expression detection
   * 5. Return detected emotion + confidence to onEmotionDetected
   * 
   * Current simulation demonstrates the complete user flow and API integration.
   */
  const simulateEmotionDetection = () => {
    setIsDetecting(true);
    
    const emotions: EmotionTypeSchema[] = ['happy', 'sad', 'calm', 'energetic', 'angry', 'neutral'];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const randomConfidence = Math.floor(Math.random() * 30) + 70; // 70-100
    
    setTimeout(() => {
      setCurrentEmotion(randomEmotion);
      setConfidence(randomConfidence);
      setIsDetecting(false);
    }, 3000);
  };

  const handleConfirm = () => {
    if (currentEmotion) {
      onEmotionDetected(currentEmotion, confidence);
      stopCamera();
    }
  };

  const handleRetry = () => {
    setCurrentEmotion(null);
    setConfidence(0);
    simulateEmotionDetection();
  };

  const emotionConfig = currentEmotion ? getEmotionConfig(currentEmotion as EmotionType) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4">
      <Card className="w-full max-w-2xl p-8 relative">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4"
          onClick={onClose}
          data-testid="button-close-detector"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="text-center mb-8">
          <h2 className="font-['Poppins'] text-3xl font-bold mb-2">
            Emotion Detection
          </h2>
          <p className="text-muted-foreground">
            Look at the camera and let us detect your mood
          </p>
        </div>

        {hasPermission === false ? (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Camera Access Required</h3>
            <p className="text-muted-foreground mb-6">
              Please allow camera access to detect your emotion
            </p>
            <Button onClick={startCamera} data-testid="button-retry-camera">
              Try Again
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative mx-auto w-80 h-80">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover rounded-full"
                style={{
                  transform: 'scaleX(-1)',
                  border: `4px solid ${emotionConfig ? emotionConfig.color : 'hsl(var(--primary))'}`,
                  boxShadow: emotionConfig ? `0 0 40px ${emotionConfig.color}40` : '0 0 40px hsl(var(--primary) / 0.3)',
                }}
                data-testid="video-camera-feed"
              />
              
              {isDetecting && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-white mx-auto mb-2" />
                    <p className="text-white font-medium">Detecting...</p>
                  </div>
                </div>
              )}
            </div>

            {currentEmotion && emotionConfig && (
              <div className="text-center space-y-4">
                <div 
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-full text-white font-semibold text-xl"
                  style={{ backgroundColor: emotionConfig.color }}
                >
                  <span className="text-3xl">{emotionConfig.icon}</span>
                  <span>{emotionConfig.label}</span>
                  <span className="text-sm opacity-90">({confidence}%)</span>
                </div>
                <p className="text-muted-foreground">{emotionConfig.description}</p>
              </div>
            )}

            <div className="flex gap-3 justify-center">
              {!currentEmotion ? (
                <Button
                  onClick={simulateEmotionDetection}
                  disabled={isDetecting}
                  data-testid="button-detect-emotion"
                >
                  {isDetecting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Detecting...
                    </>
                  ) : (
                    <>
                      <Camera className="w-4 h-4 mr-2" />
                      Detect Emotion
                    </>
                  )}
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={handleRetry}
                    data-testid="button-retry-detection"
                  >
                    Try Again
                  </Button>
                  <Button
                    onClick={handleConfirm}
                    data-testid="button-confirm-emotion"
                  >
                    Confirm & Get Recommendations
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
