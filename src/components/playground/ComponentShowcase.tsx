import { ReactNode, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Copy, Check, Eye, Code2, Monitor, Smartphone, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComponentShowcaseProps {
  title: string;
  description: string;
  children: ReactNode;
  code: string;
  className?: string;
}

type Viewport = "desktop" | "mobile";
type Theme = "dark" | "light";

const ComponentShowcase = ({ 
  title, 
  description, 
  children, 
  code,
  className = "",
}: ComponentShowcaseProps) => {
  const [copied, setCopied] = useState(false);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [previewTheme, setPreviewTheme] = useState<Theme>("dark");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const viewportConfig = {
    desktop: { width: "100%", label: "Desktop" },
    mobile: { width: "375px", label: "Mobile" }
  };

  return (
    <div className={cn("rounded-xl border border-border bg-card overflow-hidden shadow-sm", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-sm text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-2 text-xs shrink-0 ml-4"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy Code
            </>
          )}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="preview" className="w-full">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-muted/20">
          <TabsList className="h-8 bg-muted/60 p-0.5">
            <TabsTrigger value="preview" className="h-7 px-3 text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Eye className="w-3.5 h-3.5" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="h-7 px-3 text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Code2 className="w-3.5 h-3.5" />
              Code
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <div className="flex items-center rounded-lg bg-muted/60 p-0.5">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 w-7 p-0 transition-all",
                  previewTheme === "light" && "bg-background shadow-sm"
                )}
                onClick={() => setPreviewTheme("light")}
                title="Light mode"
              >
                <Sun className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 w-7 p-0 transition-all",
                  previewTheme === "dark" && "bg-background shadow-sm"
                )}
                onClick={() => setPreviewTheme("dark")}
                title="Dark mode"
              >
                <Moon className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Viewport controls */}
            <div className="hidden sm:flex items-center rounded-lg bg-muted/60 p-0.5">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 w-7 p-0 transition-all",
                  viewport === "desktop" && "bg-background shadow-sm"
                )}
                onClick={() => setViewport("desktop")}
                title="Desktop view"
              >
                <Monitor className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 w-7 p-0 transition-all",
                  viewport === "mobile" && "bg-background shadow-sm"
                )}
                onClick={() => setViewport("mobile")}
                title="Mobile view"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>

        <TabsContent value="preview" className="m-0">
          {/* Preview area with theme support - responsive heights */}
          <div className={cn(
            "min-h-[280px] max-h-[400px] sm:min-h-[320px] sm:max-h-[480px] md:min-h-[360px] md:max-h-[560px] lg:min-h-[400px] lg:max-h-[600px] overflow-y-auto p-3 sm:p-4 md:p-6 transition-colors duration-300",
            previewTheme === "dark" 
              ? "bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" 
              : "bg-gradient-to-br from-slate-100 via-white to-slate-50"
          )}>
            {/* Viewport container with responsive sizing */}
            <div 
              className="mx-auto transition-all duration-300 ease-out"
              style={{ 
                maxWidth: viewportConfig[viewport].width,
                width: "100%"
              }}
            >
              {/* Theme wrapper for components - responsive padding override */}
              <div className={cn(
                "w-full [&>section]:py-4 [&>section]:px-2 sm:[&>section]:py-6 md:[&>section]:py-8",
                previewTheme === "dark" ? "preview-dark" : "preview-light"
              )}>
                {children}
              </div>
            </div>
          </div>

          {/* Viewport indicator */}
          <div className="flex items-center justify-center gap-2 py-2 border-t border-border/30 bg-muted/10">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
              {viewportConfig[viewport].label} • {viewport === "desktop" ? "Full width" : viewportConfig[viewport].width}
            </span>
          </div>
        </TabsContent>

        <TabsContent value="code" className="m-0">
          {/* Code area - responsive heights */}
          <div className="min-h-[200px] max-h-[300px] sm:min-h-[280px] sm:max-h-[400px] md:min-h-[320px] md:max-h-[480px] overflow-auto bg-zinc-950">
            <pre className="p-3 sm:p-4 text-[11px] sm:text-xs md:text-sm leading-relaxed">
              <code className="text-zinc-300 font-mono whitespace-pre-wrap break-words block max-w-full">{code}</code>
            </pre>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ComponentShowcase;
