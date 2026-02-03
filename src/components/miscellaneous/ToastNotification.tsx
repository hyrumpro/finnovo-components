import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, AlertCircle, Info, Bell, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "warning" | "info" | "loading";

const toastConfigs = {
  success: { icon: Check, color: "bg-emerald-500", title: "Success!" },
  error: { icon: X, color: "bg-red-500", title: "Error!" },
  warning: { icon: AlertCircle, color: "bg-amber-500", title: "Warning!" },
  info: { icon: Info, color: "bg-blue-500", title: "Info" },
  loading: { icon: Loader2, color: "bg-violet-500", title: "Loading..." },
};

interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

const ToastNotification = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (type: ToastType) => {
    const messages = {
      success: "Your changes have been saved successfully!",
      error: "Something went wrong. Please try again.",
      warning: "This action cannot be undone.",
      info: "New features are available. Check them out!",
      loading: "Processing your request...",
    };

    const newToast: Toast = {
      id: Date.now(),
      type,
      message: messages[type],
    };

    setToasts((prev) => [...prev, newToast]);

    if (type !== "loading") {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4000);
    }
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Toast Notifications</h2>
        <p className="text-muted-foreground">Click buttons to trigger different toast types</p>
      </div>

      {/* Trigger buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {(Object.keys(toastConfigs) as ToastType[]).map((type) => {
          const config = toastConfigs[type];
          return (
            <motion.button
              key={type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => addToast(type)}
              className={cn(
                "px-4 py-2.5 rounded-xl font-medium text-sm capitalize flex items-center gap-2 text-white",
                config.color
              )}
            >
              <config.icon className={cn("w-4 h-4", type === "loading" && "animate-spin")} />
              {type}
            </motion.button>
          );
        })}
      </div>

      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const config = toastConfigs[toast.type];
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                layout
                className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl shadow-lg min-w-[300px] max-w-[400px]"
              >
                {/* Icon */}
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white", config.color)}>
                  <config.icon className={cn("w-4 h-4", toast.type === "loading" && "animate-spin")} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground text-sm">{config.title}</h4>
                  <p className="text-muted-foreground text-sm mt-0.5">{toast.message}</p>
                </div>

                {/* Close button */}
                <button
                  onClick={() => removeToast(toast.id)}
                  className="p-1 rounded-md hover:bg-muted transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Preview area */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-4">Toast Preview (Static)</h3>
        <div className="space-y-3">
          {(Object.keys(toastConfigs) as ToastType[]).map((type) => {
            const config = toastConfigs[type];
            return (
              <div
                key={type}
                className="flex items-start gap-3 p-3 bg-muted/50 rounded-xl"
              >
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white", config.color)}>
                  <config.icon className={cn("w-4 h-4", type === "loading" && "animate-spin")} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{config.title}</h4>
                  <p className="text-muted-foreground text-xs mt-0.5">Example {type} message</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ToastNotificationCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

const ToastNotification = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (type, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="bg-card border rounded-xl p-4"
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};`;

export default ToastNotification;
