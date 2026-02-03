import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, ArrowRight, File, Settings, User, Home, Mail, Calendar, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

const commands = [
  { icon: Home, label: "Go to Home", shortcut: "H", category: "Navigation" },
  { icon: File, label: "New Document", shortcut: "N", category: "Actions" },
  { icon: User, label: "View Profile", shortcut: "P", category: "Navigation" },
  { icon: Settings, label: "Settings", shortcut: "S", category: "Navigation" },
  { icon: Mail, label: "Send Email", shortcut: "E", category: "Actions" },
  { icon: Calendar, label: "Schedule Meeting", shortcut: "M", category: "Actions" },
  { icon: Sparkles, label: "AI Assistant", shortcut: "A", category: "Tools" },
];

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, typeof commands>);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Command Palette</h2>
        <p className="text-muted-foreground">Press ⌘K or click the button to open</p>
      </div>

      {/* Trigger button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors"
      >
        <Search className="w-4 h-4 text-muted-foreground" />
        <span className="text-muted-foreground">Search commands...</span>
        <div className="flex items-center gap-1 ml-4">
          <kbd className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded font-mono">⌘</kbd>
          <kbd className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded font-mono">K</kbd>
        </div>
      </motion.button>

      {/* Command palette modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />

            {/* Palette */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search commands..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-muted rounded-md transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Commands list */}
              <div className="max-h-[300px] overflow-y-auto p-2">
                {Object.entries(groupedCommands).length > 0 ? (
                  Object.entries(groupedCommands).map(([category, cmds]) => (
                    <div key={category} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 text-xs font-medium text-muted-foreground">
                        {category}
                      </p>
                      {cmds.map((cmd, idx) => {
                        const globalIndex = filteredCommands.indexOf(cmd);
                        return (
                          <motion.button
                            key={cmd.label}
                            whileHover={{ x: 4 }}
                            onClick={() => {
                              setIsOpen(false);
                              setSearch("");
                            }}
                            className={cn(
                              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                              globalIndex === selectedIndex
                                ? "bg-primary/10 text-primary"
                                : "hover:bg-muted text-foreground"
                            )}
                          >
                            <cmd.icon className="w-4 h-4" />
                            <span className="flex-1 text-left text-sm">{cmd.label}</span>
                            <kbd className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded font-mono">
                              {cmd.shortcut}
                            </kbd>
                          </motion.button>
                        );
                      })}
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    No commands found
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-muted/50 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 bg-muted rounded font-mono">↑↓</kbd>
                  <span>Navigate</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 bg-muted rounded font-mono">↵</kbd>
                  <span>Select</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 bg-muted rounded font-mono">Esc</kbd>
                  <span>Close</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const CommandPaletteCode = `import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 flex items-center justify-center z-50"
        >
          <div className="bg-card rounded-2xl p-4 w-full max-w-lg">
            <input value={search} onChange={e => setSearch(e.target.value)} />
            {/* Command list */}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};`;

export default CommandPalette;
