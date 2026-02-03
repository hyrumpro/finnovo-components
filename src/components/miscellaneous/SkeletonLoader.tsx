import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const SkeletonLoader = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Skeleton Loaders</h2>
        <p className="text-muted-foreground">Beautiful loading states for better UX</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card skeleton */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Card Skeleton</h3>
          <div className="space-y-4">
            <Skeleton className="h-40 w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Profile skeleton */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Profile Skeleton</h3>
          <div className="flex items-center gap-4 mb-4">
            <Skeleton className="w-16 h-16 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>

        {/* List skeleton */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">List Skeleton</h3>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-3 w-full max-w-[200px]" />
                  <Skeleton className="h-2 w-full max-w-[150px]" />
                </div>
                <Skeleton className="w-16 h-6 rounded-md" />
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard skeleton */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Dashboard Skeleton</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-3 bg-muted/50 rounded-xl">
                <Skeleton className="h-3 w-16 mb-2" />
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>

        {/* Table skeleton */}
        <div className="bg-card border border-border rounded-2xl p-6 md:col-span-2">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Table Skeleton</h3>
          <div className="space-y-3">
            {/* Header */}
            <div className="flex gap-4 pb-3 border-b border-border">
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24 ml-auto" />
              <Skeleton className="h-4 w-20" />
            </div>
            {/* Rows */}
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 py-2">
                <Skeleton className="w-8 h-8 rounded-full" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-3 w-40" />
                  <Skeleton className="h-2 w-24" />
                </div>
                <Skeleton className="h-6 w-16 rounded-md" />
                <Skeleton className="h-8 w-8 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Skeleton = ({ className }: { className?: string }) => {
  return (
    <motion.div
      className={cn("bg-muted rounded-md relative overflow-hidden", className)}
    >
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </motion.div>
  );
};

export const SkeletonLoaderCode = `import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const Skeleton = ({ className }) => {
  return (
    <motion.div className={cn("bg-muted rounded-md relative overflow-hidden", className)}>
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </motion.div>
  );
};

// Usage:
<Skeleton className="h-4 w-full" />
<Skeleton className="w-16 h-16 rounded-full" />`;

export default SkeletonLoader;
