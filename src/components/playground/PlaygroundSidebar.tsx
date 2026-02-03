import { 
  LogIn, 
  CreditCard, 
  Layout,
  Sparkles,
  ChevronRight,
  LayoutGrid,
  FileText,
  MessageSquare,
  Star,
  Zap,
  Puzzle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  count?: number;
  badge?: string;
  badgeVariant?: "new" | "soon" | "count";
}

interface PlaygroundSidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const blocksAndSections: NavItem[] = [
  { id: "login", label: "Login", icon: LogIn, count: 8 },
  { id: "features", label: "Features", icon: LayoutGrid, count: 12 },
  { id: "faqs", label: "FAQs", icon: FileText, count: 8 },
  { id: "footers", label: "Footers", icon: Layout, count: 9 },
  { id: "heroes", label: "Heroes", icon: Star, count: 8 },
  { id: "pricing", label: "Pricing", icon: CreditCard, count: 12 },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare, count: 10 },
  { id: "contact", label: "Contact", icon: Zap, count: 7 },
  { id: "cta", label: "Call to Action", icon: Sparkles, count: 10, badge: "New", badgeVariant: "new" },
  { id: "miscellaneous", label: "Miscellaneous", icon: Puzzle, count: 24, badge: "Hot", badgeVariant: "new" },
];

const PlaygroundSidebar = ({ 
  activeCategory, 
  onCategoryChange,
}: PlaygroundSidebarProps) => {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const renderNavItem = (item: NavItem, disabled: boolean = false) => {
    const isActive = activeCategory === item.id;
    
    return (
      <SidebarMenuItem key={item.id}>
        <SidebarMenuButton
          onClick={() => !disabled && onCategoryChange(item.id)}
          isActive={isActive}
          tooltip={isCollapsed ? item.label : undefined}
          className={cn(
            "transition-all duration-200",
            disabled && "opacity-50 cursor-not-allowed",
            isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
          )}
        >
          <item.icon className="h-4 w-4" />
          <span className="flex-1">{item.label}</span>
          {item.badge && item.badgeVariant === "new" && (
            <Badge className="h-5 px-1.5 text-[10px] bg-red-500/20 text-red-400 border-0 font-medium">
              {item.badge}
            </Badge>
          )}
          {item.badge && item.badgeVariant === "soon" && (
            <Badge variant="outline" className="h-5 px-1.5 text-[10px] text-muted-foreground border-border/50 font-normal">
              {item.badge}
            </Badge>
          )}
          {item.count && (
            <span className="text-xs text-muted-foreground">{item.count}</span>
          )}
          {isActive && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-md shadow-primary/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm text-foreground">Finnovo Components</span>
              <span className="text-[10px] text-muted-foreground">Free UI Components</span>
            </div>
          )}
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2">
        {/* Blocks & Sections */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">
            Blocks & Sections
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {blocksAndSections.map((item) => 
                renderNavItem(item, item.badgeVariant === "soon")
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        {!isCollapsed && (
          <div className="rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 p-3">
            <h3 className="font-medium text-xs text-foreground mb-1">
              Request a Component
            </h3>
            <p className="text-[10px] text-muted-foreground mb-2">
              Need something specific?
            </p>
            <a 
              href="mailto:hyrumpa@gmail.com?subject=Wanting%20a%20new%20feature%20on%20Finnovo%20Components"
              className="w-full text-xs h-7 px-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center"
            >
              Submit Request
            </a>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};

export default PlaygroundSidebar;
