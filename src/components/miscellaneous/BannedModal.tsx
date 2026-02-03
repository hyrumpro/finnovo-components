import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { XCircle, AlertTriangle, Ban, Clock, Mail, ExternalLink, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalType = "banned" | "suspended" | "restricted";

const modalConfigs = {
  banned: {
    icon: Ban,
    title: "Account Banned",
    description: "Your account has been permanently banned due to repeated violations of our Terms of Service.",
    color: "from-red-500 to-rose-600",
    iconBg: "bg-red-500/10",
    iconColor: "text-red-500",
  },
  suspended: {
    icon: Clock,
    title: "Account Suspended",
    description: "Your account has been temporarily suspended for 7 days due to suspicious activity.",
    color: "from-orange-500 to-amber-600",
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-500",
  },
  restricted: {
    icon: AlertTriangle,
    title: "Limited Access",
    description: "Some features have been restricted on your account pending verification.",
    color: "from-yellow-500 to-amber-500",
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-500",
  },
};

const BannedModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>("banned");

  const config = modalConfigs[modalType];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Trigger buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        {(Object.keys(modalConfigs) as ModalType[]).map((type) => {
          const cfg = modalConfigs[type];
          return (
            <motion.button
              key={type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setModalType(type);
                setIsOpen(true);
              }}
              className={cn(
                "px-4 py-2.5 rounded-xl font-medium text-sm capitalize flex items-center gap-2",
                "bg-gradient-to-r text-white shadow-lg",
                cfg.color
              )}
            >
              <cfg.icon className="w-4 h-4" />
              {type} Modal
            </motion.button>
          );
        })}
      </div>
      
      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Gradient header */}
              <div className={cn("h-2 bg-gradient-to-r", config.color)} />
              
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
              
              {/* Content */}
              <div className="p-6 pt-8">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className={cn(
                    "w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center",
                    config.iconBg
                  )}
                >
                  <config.icon className={cn("w-8 h-8", config.iconColor)} />
                </motion.div>
                
                {/* Title & Description */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {config.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {config.description}
                  </p>
                </div>
                
                {/* Violation details */}
                <div className="bg-muted/50 rounded-xl p-4 mb-6">
                  <h4 className="text-sm font-medium text-foreground mb-2">Reason for action:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                      <span>Violation of community guidelines</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                      <span>Multiple reported incidents</span>
                    </li>
                  </ul>
                </div>
                
                {/* Actions */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Support
                  </motion.button>
                  
                  <button className="w-full py-3 text-muted-foreground hover:text-foreground rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    View Terms of Service
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const BannedModalCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ban, X, Mail } from "lucide-react";

const BannedModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Show Modal</button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <div onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/50" />
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative bg-card rounded-2xl p-6"
            >
              <Ban className="w-16 h-16 text-red-500 mx-auto" />
              <h3>Account Banned</h3>
              <button onClick={() => setIsOpen(false)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};`;

export default BannedModal;
