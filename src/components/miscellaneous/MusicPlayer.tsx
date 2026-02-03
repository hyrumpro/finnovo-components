import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Repeat, Shuffle, ListMusic } from "lucide-react";
import { cn } from "@/lib/utils";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState(75);
  const [isLiked, setIsLiked] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const formatTime = (percent: number) => {
    const totalSeconds = (percent / 100) * 234; // 3:54 song length
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-3xl p-6 shadow-xl"
      >
        {/* Album art with animation */}
        <div className="relative mx-auto w-48 h-48 mb-6">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-full h-full rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 shadow-2xl shadow-purple-500/30 flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-card border-4 border-background" />
          </motion.div>
          
          {/* Vinyl grooves effect */}
          <div className="absolute inset-0 rounded-full border-[3px] border-white/5 pointer-events-none" />
          <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute inset-8 rounded-full border border-white/5 pointer-events-none" />
        </div>
        
        {/* Song info */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-foreground">Midnight Dreams</h3>
          <p className="text-sm text-muted-foreground">Aurora & The Lights</p>
        </div>
        
        {/* Progress bar */}
        <div className="mb-4">
          <div className="relative h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>{formatTime(progress)}</span>
            <span>3:54</span>
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className={cn(
              "p-2 rounded-full transition-colors",
              isShuffle ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Shuffle className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-foreground hover:text-primary transition-colors">
            <SkipBack className="w-6 h-6" />
          </button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7" />
            ) : (
              <Play className="w-7 h-7 ml-1" />
            )}
          </motion.button>
          
          <button className="p-2 text-foreground hover:text-primary transition-colors">
            <SkipForward className="w-6 h-6" />
          </button>
          
          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className={cn(
              "p-2 rounded-full transition-colors",
              isRepeat ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Repeat className="w-5 h-5" />
          </button>
        </div>
        
        {/* Bottom controls */}
        <div className="flex items-center justify-between">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className="p-2"
          >
            <Heart className={cn(
              "w-5 h-5 transition-colors",
              isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-foreground"
            )} />
          </motion.button>
          
          <div className="flex items-center gap-2 w-32">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-foreground rounded-full"
                style={{ width: `${volume}%` }}
              />
            </div>
          </div>
          
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <ListMusic className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const MusicPlayerCode = `import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  return (
    <div className="bg-card rounded-3xl p-6">
      <motion.div
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="w-48 h-48 rounded-full bg-gradient-to-br from-violet-500 to-pink-500"
      />
      
      <div className="h-1.5 bg-muted rounded-full">
        <div style={{ width: progress + "%" }} className="h-full bg-primary" />
      </div>
      
      <div className="flex items-center justify-center gap-4">
        <button><SkipBack /></button>
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause /> : <Play />}
        </button>
        <button><SkipForward /></button>
      </div>
    </div>
  );
};`;

export default MusicPlayer;
