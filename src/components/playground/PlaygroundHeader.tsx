import { Github, Sparkles, Star, Heart, Home, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

const PlaygroundHeader = () => {
  const { state } = useSidebar();

  return (
    <header className="sticky top-0 z-50 w-full h-14 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="h-8 w-8" />
          
          {/* Branding */}
          <div className="flex items-center gap-3 pl-2 border-l border-border">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-md shadow-primary/20 group-hover:shadow-lg transition-shadow">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-foreground text-sm leading-none">Finnovo Components</span>
                <span className="text-[10px] text-muted-foreground">by Hyrum David</span>
              </div>
            </Link>
            <Badge variant="secondary" className="hidden md:flex gap-1.5 py-1 text-xs bg-muted/50">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              100% Free
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Home Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0" 
            asChild
          >
            <Link to="/">
              <Home className="w-4 h-4" />
            </Link>
          </Button>

          {/* Docs Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2 text-xs h-8 hidden sm:inline-flex" 
            asChild
          >
            <Link to="/docs">
              <BookOpen className="w-4 h-4" />
              <span>Docs</span>
            </Link>
          </Button>

          {/* Ko-fi Support Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2 text-xs h-8 text-pink-400 hover:text-pink-300 hover:bg-pink-500/10" 
            asChild
          >
            <a 
              href="https://ko-fi.com/hyrumdavid" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              <span className="hidden sm:inline">Support</span>
            </a>
          </Button>

          {/* GitHub Star Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2 text-xs h-8 hover:bg-muted/80" 
            asChild
          >
            <a 
              href="https://github.com/hyrumpro/finnovo-components" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default PlaygroundHeader;
