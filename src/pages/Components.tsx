import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import PlaygroundHeader from "@/components/playground/PlaygroundHeader";
import PlaygroundSidebar from "@/components/playground/PlaygroundSidebar";
import ComponentShowcase from "@/components/playground/ComponentShowcase";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

// Login Components
import LoginMinimal, { LoginMinimalCode } from "@/components/login/LoginMinimal";
import LoginSplitScreen, { LoginSplitScreenCode } from "@/components/login/LoginSplitScreen";
import LoginGlass, { LoginGlassCode } from "@/components/login/LoginGlass";
import LoginSocialFirst, { LoginSocialFirstCode } from "@/components/login/LoginSocialFirst";
import LoginCompact, { LoginCompactCode } from "@/components/login/LoginCompact";
import LoginNeon, { LoginNeonCode } from "@/components/login/LoginNeon";
import LoginMagicLink, { LoginMagicLinkCode } from "@/components/login/LoginMagicLink";
import LoginAcme, { LoginAcmeCode } from "@/components/login/LoginAcme";

// Feature Components
import FeatureCards, { FeatureCardsCode } from "@/components/features/FeatureCards";
import FeatureBento, { FeatureBentoCode } from "@/components/features/FeatureBento";
import FeatureList, { FeatureListCode } from "@/components/features/FeatureList";
import FeatureShowcase, { FeatureShowcaseCode } from "@/components/features/FeatureShowcase";
import FeatureTimeline, { FeatureTimelineCode } from "@/components/features/FeatureTimeline";
import FeatureMinimal, { FeatureMinimalCode } from "@/components/features/FeatureMinimal";
import FeatureIcons, { FeatureIconsCode } from "@/components/features/FeatureIcons";
import FeatureHero, { FeatureHeroCode } from "@/components/features/FeatureHero";
import FeatureComparison, { FeatureComparisonCode } from "@/components/features/FeatureComparison";
import FeatureAccordion, { FeatureAccordionCode } from "@/components/features/FeatureAccordion";
import FeatureTabs, { FeatureTabsCode } from "@/components/features/FeatureTabs";
import FeatureStats, { FeatureStatsCode } from "@/components/features/FeatureStats";

// FAQ Components
import FaqAccordion, { FaqAccordionCode } from "@/components/faq/FaqAccordion";
import FaqCards, { FaqCardsCode } from "@/components/faq/FaqCards";
import FaqTwoColumn, { FaqTwoColumnCode } from "@/components/faq/FaqTwoColumn";
import FaqCategorized, { FaqCategorizedCode } from "@/components/faq/FaqCategorized";
import FaqSearch, { FaqSearchCode } from "@/components/faq/FaqSearch";
import FaqMinimal, { FaqMinimalCode } from "@/components/faq/FaqMinimal";
import FaqBubbles, { FaqBubblesCode } from "@/components/faq/FaqBubbles";
import FaqCTA, { FaqCTACode } from "@/components/faq/FaqCTA";

// Footer Components
import FooterSimple, { FooterSimpleCode } from "@/components/footer/FooterSimple";
import FooterColumns, { FooterColumnsCode } from "@/components/footer/FooterColumns";
import FooterMinimal, { FooterMinimalCode } from "@/components/footer/FooterMinimal";
import FooterCTA, { FooterCTACode } from "@/components/footer/FooterCTA";
import FooterDark, { FooterDarkCode } from "@/components/footer/FooterDark";
import FooterGradient, { FooterGradientCode } from "@/components/footer/FooterGradient";
import FooterCompact, { FooterCompactCode } from "@/components/footer/FooterCompact";
import FooterNewsletter, { FooterNewsletterCode } from "@/components/footer/FooterNewsletter";
import FooterLanguage, { FooterLanguageCode } from "@/components/footer/FooterLanguage";

// Hero Components
import HeroMinimal, { HeroMinimalCode } from "@/components/hero/HeroMinimal";
import HeroGradientText, { HeroGradientTextCode } from "@/components/hero/HeroGradientText";
import HeroSplit, { HeroSplitCode } from "@/components/hero/HeroSplit";
import HeroBento, { HeroBentoCode } from "@/components/hero/HeroBento";
import HeroFloatingCards, { HeroFloatingCardsCode } from "@/components/hero/HeroFloatingCards";
import HeroStats, { HeroStatsCode } from "@/components/hero/HeroStats";
import HeroAurora, { HeroAuroraCode } from "@/components/hero/HeroAurora";
import HeroGlassmorphism, { HeroGlassmorphismCode } from "@/components/hero/HeroGlassmorphism";

// Pricing Components
import PricingSimple, { PricingSimpleCode } from "@/components/pricing/PricingSimple";
import PricingToggle, { PricingToggleCode } from "@/components/pricing/PricingToggle";
import PricingGradient, { PricingGradientCode } from "@/components/pricing/PricingGradient";
import PricingComparison, { PricingComparisonCode } from "@/components/pricing/PricingComparison";
import PricingCards, { PricingCardsCode } from "@/components/pricing/PricingCards";
import PricingMinimal, { PricingMinimalCode } from "@/components/pricing/PricingMinimal";
import PricingTiers, { PricingTiersCode } from "@/components/pricing/PricingTiers";
import PricingEnterprise, { PricingEnterpriseCode } from "@/components/pricing/PricingEnterprise";
import PricingSlider, { PricingSliderCode } from "@/components/pricing/PricingSlider";
import PricingHorizontal, { PricingHorizontalCode } from "@/components/pricing/PricingHorizontal";
import PricingDark, { PricingDarkCode } from "@/components/pricing/PricingDark";
import PricingMinimalist, { PricingMinimalistCode } from "@/components/pricing/PricingMinimalist";

// Testimonial Components
import TestimonialCards, { TestimonialCardsCode } from "@/components/testimonials/TestimonialCards";
import TestimonialCarousel, { TestimonialCarouselCode } from "@/components/testimonials/TestimonialCarousel";
import TestimonialMasonry, { TestimonialMasonryCode } from "@/components/testimonials/TestimonialMasonry";
import TestimonialSpotlight, { TestimonialSpotlightCode } from "@/components/testimonials/TestimonialSpotlight";
import TestimonialGrid, { TestimonialGridCode } from "@/components/testimonials/TestimonialGrid";
import TestimonialMinimal, { TestimonialMinimalCode } from "@/components/testimonials/TestimonialMinimal";
import TestimonialVideo, { TestimonialVideoCode } from "@/components/testimonials/TestimonialVideo";
import TestimonialLogos, { TestimonialLogosCode } from "@/components/testimonials/TestimonialLogos";
import TestimonialStats, { TestimonialStatsCode } from "@/components/testimonials/TestimonialStats";
import TestimonialMarquee, { TestimonialMarqueeCode } from "@/components/testimonials/TestimonialMarquee";

// Contact Components
import ContactForm, { ContactFormCode } from "@/components/contact/ContactForm";
import ContactSplit, { ContactSplitCode } from "@/components/contact/ContactSplit";
import ContactMinimal, { ContactMinimalCode } from "@/components/contact/ContactMinimal";
import ContactCards, { ContactCardsCode } from "@/components/contact/ContactCards";
import ContactMap, { ContactMapCode } from "@/components/contact/ContactMap";
import ContactSchedule, { ContactScheduleCode } from "@/components/contact/ContactSchedule";
import ContactChat, { ContactChatCode } from "@/components/contact/ContactChat";

// CTA Components
import CtaSimple, { CtaSimpleCode } from "@/components/cta/CtaSimple";
import CtaGradient, { CtaGradientCode } from "@/components/cta/CtaGradient";
import CtaSplit, { CtaSplitCode } from "@/components/cta/CtaSplit";
import CtaNewsletter, { CtaNewsletterCode } from "@/components/cta/CtaNewsletter";
import CtaStats, { CtaStatsCode } from "@/components/cta/CtaStats";
import CtaMinimal, { CtaMinimalCode } from "@/components/cta/CtaMinimal";
import CtaCards, { CtaCardsCode } from "@/components/cta/CtaCards";
import CtaFloating, { CtaFloatingCode } from "@/components/cta/CtaFloating";
import CtaImage, { CtaImageCode } from "@/components/cta/CtaImage";
import CtaDark, { CtaDarkCode } from "@/components/cta/CtaDark";

// Miscellaneous Components
import DragDropUpload, { DragDropUploadCode } from "@/components/miscellaneous/DragDropUpload";
import Holographic3DScene, { Holographic3DSceneCode } from "@/components/miscellaneous/Holographic3DScene";
import FloatingCube3D, { FloatingCube3DCode } from "@/components/miscellaneous/FloatingCube3D";
import ChatInterface, { ChatInterfaceCode } from "@/components/miscellaneous/ChatInterface";
import ChatInterfaceMinimal, { ChatInterfaceMinimalCode } from "@/components/miscellaneous/ChatInterfaceMinimal";
import MusicPlayer, { MusicPlayerCode } from "@/components/miscellaneous/MusicPlayer";
import FrostedPanel, { FrostedPanelCode } from "@/components/miscellaneous/FrostedPanel";
import FrostedCard, { FrostedCardCode } from "@/components/miscellaneous/FrostedCard";
import FrostedNav, { FrostedNavCode } from "@/components/miscellaneous/FrostedNav";
import BannedModal, { BannedModalCode } from "@/components/miscellaneous/BannedModal";
import AnimatedCounter, { AnimatedCounterCode } from "@/components/miscellaneous/AnimatedCounter";
import GlowingButton, { GlowingButtonCode } from "@/components/miscellaneous/GlowingButton";
import FloatingDock, { FloatingDockCode } from "@/components/miscellaneous/FloatingDock";
import SpotlightCard, { SpotlightCardCode } from "@/components/miscellaneous/SpotlightCard";
import TiltCard, { TiltCardCode } from "@/components/miscellaneous/TiltCard";
import MagneticButton, { MagneticButtonCode } from "@/components/miscellaneous/MagneticButton";
import TypewriterText, { TypewriterTextCode } from "@/components/miscellaneous/TypewriterText";
import MorphingCard, { MorphingCardCode } from "@/components/miscellaneous/MorphingCard";
import GradientBorder, { GradientBorderCode } from "@/components/miscellaneous/GradientBorder";
import SkeletonLoader, { SkeletonLoaderCode } from "@/components/miscellaneous/SkeletonLoader";
import ToastNotification, { ToastNotificationCode } from "@/components/miscellaneous/ToastNotification";
import CommandPalette, { CommandPaletteCode } from "@/components/miscellaneous/CommandPalette";
import ProgressSteps, { ProgressStepsCode } from "@/components/miscellaneous/ProgressSteps";
import KofiButton, { KofiButtonCode } from "@/components/miscellaneous/KofiButton";
import TerminalSimulator, { TerminalSimulatorCode } from "@/components/miscellaneous/TerminalSimulator";

const miscellaneousComponents = [
  { id: "terminal-simulator", title: "Terminal Simulator", description: "Auto-typing console with animated lines", component: <TerminalSimulator />, code: TerminalSimulatorCode },
  { id: "kofi-button", title: "Ko-fi Support Buttons", description: "Support/donation button variants", component: <KofiButton />, code: KofiButtonCode },
  { id: "drag-drop", title: "Drag & Drop Upload", description: "File upload with drag and drop support", component: <DragDropUpload />, code: DragDropUploadCode },
  { id: "holographic-3d", title: "Holographic 3D Scene", description: "Interactive parallax depth scene", component: <Holographic3DScene />, code: Holographic3DSceneCode },
  { id: "floating-cube", title: "3D Floating Cube", description: "Interactive rotating cube with faces", component: <FloatingCube3D />, code: FloatingCube3DCode },
  { id: "chat-interface", title: "AI Chat Interface", description: "Chat with model dropdown selector", component: <ChatInterface />, code: ChatInterfaceCode },
  { id: "chat-minimal", title: "Minimal Chat", description: "Clean, focused chat interface", component: <ChatInterfaceMinimal />, code: ChatInterfaceMinimalCode },
  { id: "music-player", title: "Music Player", description: "Beautiful audio player with controls", component: <MusicPlayer />, code: MusicPlayerCode },
  { id: "control-panel", title: "Control Panel", description: "iOS-style quick settings UI", component: <FrostedPanel />, code: FrostedPanelCode },
  { id: "glass-card", title: "Glass Pricing Card", description: "Premium glassmorphism pricing", component: <FrostedCard />, code: FrostedCardCode },
  { id: "dock-nav", title: "Dock Navigation", description: "Floating navigation bar", component: <FrostedNav />, code: FrostedNavCode },
  { id: "banned-modal", title: "Banned/Restricted Modals", description: "Account status notification modals", component: <BannedModal />, code: BannedModalCode },
  { id: "animated-counter", title: "Animated Counter", description: "Number counter with spring animation", component: <AnimatedCounter />, code: AnimatedCounterCode },
  { id: "glowing-button", title: "Glowing Buttons", description: "Neon glow and gradient effects", component: <GlowingButton />, code: GlowingButtonCode },
  { id: "floating-dock", title: "Floating Dock", description: "macOS-style dock with magnification", component: <FloatingDock />, code: FloatingDockCode },
  { id: "spotlight-card", title: "Spotlight Card", description: "Mouse-following spotlight effect", component: <SpotlightCard />, code: SpotlightCardCode },
  { id: "tilt-card", title: "Tilt Cards", description: "3D perspective tilt on hover", component: <TiltCard />, code: TiltCardCode },
  { id: "magnetic-button", title: "Magnetic Buttons", description: "Cursor-following magnetic effect", component: <MagneticButton />, code: MagneticButtonCode },
  { id: "typewriter", title: "Typewriter Text", description: "Dynamic typing animation", component: <TypewriterText />, code: TypewriterTextCode },
  { id: "morphing-card", title: "Morphing Cards", description: "Click to expand with layout animation", component: <MorphingCard />, code: MorphingCardCode },
  { id: "gradient-border", title: "Gradient Borders", description: "Animated gradient border effects", component: <GradientBorder />, code: GradientBorderCode },
  { id: "skeleton", title: "Skeleton Loaders", description: "Beautiful loading skeleton states", component: <SkeletonLoader />, code: SkeletonLoaderCode },
  { id: "toast", title: "Toast Notifications", description: "Animated toast messages", component: <ToastNotification />, code: ToastNotificationCode },
  { id: "command-palette", title: "Command Palette", description: "⌘K style command menu", component: <CommandPalette />, code: CommandPaletteCode },
  { id: "progress-steps", title: "Progress Steps", description: "Step progress indicators", component: <ProgressSteps />, code: ProgressStepsCode },
];

const loginComponents = [
  { id: "minimal", title: "Minimal Dark", description: "Clean, focused signup form with social auth", component: <LoginMinimal />, code: LoginMinimalCode },
  { id: "split-screen", title: "Split Screen", description: "Elegant two-panel layout with gradient branding", component: <LoginSplitScreen />, code: LoginSplitScreenCode },
  { id: "glass", title: "Glassmorphism", description: "Modern frosted glass effect with gradient orbs", component: <LoginGlass />, code: LoginGlassCode },
  { id: "social-first", title: "Social First", description: "OAuth-focused with multiple provider options", component: <LoginSocialFirst />, code: LoginSocialFirstCode },
  { id: "compact", title: "Compact", description: "Minimal footprint, maximum functionality", component: <LoginCompact />, code: LoginCompactCode },
  { id: "neon", title: "Neon Glow", description: "Bold cyberpunk aesthetic with glow effects", component: <LoginNeon />, code: LoginNeonCode },
  { id: "magic-link", title: "Magic Link", description: "Passwordless authentication with email magic link", component: <LoginMagicLink />, code: LoginMagicLinkCode },
  { id: "acme", title: "Acme Split", description: "Clean split layout with light gradient branding", component: <LoginAcme />, code: LoginAcmeCode },
];

const featureComponents = [
  { id: "cards", title: "Feature Cards", description: "Grid layout with gradient icons and hover effects", component: <FeatureCards />, code: FeatureCardsCode },
  { id: "bento", title: "Bento Grid", description: "Modern asymmetric bento-style layout", component: <FeatureBento />, code: FeatureBentoCode },
  { id: "hero", title: "Feature Hero", description: "Bold gradient hero section with CTA and stats", component: <FeatureHero />, code: FeatureHeroCode },
  { id: "tabs", title: "Feature Tabs", description: "Interactive tabbed content with smooth animations", component: <FeatureTabs />, code: FeatureTabsCode },
  { id: "stats", title: "Feature Stats", description: "Metrics showcase with trends and icons", component: <FeatureStats />, code: FeatureStatsCode },
  { id: "comparison", title: "Feature Comparison", description: "Side-by-side comparison table", component: <FeatureComparison />, code: FeatureComparisonCode },
  { id: "accordion", title: "Feature Accordion", description: "Expandable feature details with icons", component: <FeatureAccordion />, code: FeatureAccordionCode },
  { id: "showcase", title: "Feature Showcase", description: "Cards with stats and hover gradient effects", component: <FeatureShowcase />, code: FeatureShowcaseCode },
  { id: "list", title: "Feature List", description: "Clean checklist with pricing CTA", component: <FeatureList />, code: FeatureListCode },
  { id: "timeline", title: "Feature Timeline", description: "Vertical timeline with animated steps", component: <FeatureTimeline />, code: FeatureTimelineCode },
  { id: "minimal", title: "Feature Grid", description: "Minimalist numbered grid layout", component: <FeatureMinimal />, code: FeatureMinimalCode },
  { id: "icons", title: "Feature Icons", description: "Icon-focused grid with hover states", component: <FeatureIcons />, code: FeatureIconsCode },
];

const faqComponents = [
  { id: "accordion", title: "FAQ Accordion", description: "Classic expandable accordion with smooth animations", component: <FaqAccordion />, code: FaqAccordionCode },
  { id: "cards", title: "FAQ Cards", description: "Grid layout with icon-enhanced question cards", component: <FaqCards />, code: FaqCardsCode },
  { id: "two-column", title: "Two Column", description: "Split layout with sticky title and support CTA", component: <FaqTwoColumn />, code: FaqTwoColumnCode },
  { id: "categorized", title: "Categorized", description: "Tab-based categories for organized FAQs", component: <FaqCategorized />, code: FaqCategorizedCode },
  { id: "search", title: "Searchable", description: "Full-text search with instant filtering", component: <FaqSearch />, code: FaqSearchCode },
  { id: "minimal", title: "Minimal", description: "Clean, distraction-free expandable list", component: <FaqMinimal />, code: FaqMinimalCode },
  { id: "bubbles", title: "Chat Bubbles", description: "Conversational Q&A chat-style layout", component: <FaqBubbles />, code: FaqBubblesCode },
  { id: "cta", title: "FAQ with CTA", description: "FAQ section paired with support call-to-action", component: <FaqCTA />, code: FaqCTACode },
];

const footerComponents = [
  { id: "simple", title: "Simple Footer", description: "Clean horizontal layout with logo, links, and copyright", component: <FooterSimple />, code: FooterSimpleCode },
  { id: "columns", title: "Multi-Column", description: "Organized columns with newsletter signup", component: <FooterColumns />, code: FooterColumnsCode },
  { id: "minimal", title: "Minimal Centered", description: "Compact centered design with social links", component: <FooterMinimal />, code: FooterMinimalCode },
  { id: "cta", title: "Footer with CTA", description: "Newsletter signup integrated in footer", component: <FooterCTA />, code: FooterCTACode },
  { id: "dark", title: "Dark Branded", description: "Bold dark theme with gradient accent", component: <FooterDark />, code: FooterDarkCode },
  { id: "gradient", title: "Gradient", description: "Colorful gradient background footer", component: <FooterGradient />, code: FooterGradientCode },
  { id: "compact", title: "Compact", description: "Minimal single-line footer", component: <FooterCompact />, code: FooterCompactCode },
  { id: "newsletter", title: "Newsletter Focus", description: "Email-first footer with large signup", component: <FooterNewsletter />, code: FooterNewsletterCode },
  { id: "language", title: "Language Selector", description: "Footer with i18n language picker", component: <FooterLanguage />, code: FooterLanguageCode },
];

const heroComponents = [
  { id: "minimal", title: "Minimal", description: "Clean, typography-focused hero", component: <HeroMinimal />, code: HeroMinimalCode },
  { id: "gradient-text", title: "Gradient Text", description: "Bold gradient headline with blur effects", component: <HeroGradientText />, code: HeroGradientTextCode },
  { id: "split", title: "Split Layout", description: "Two-column hero with image placeholder", component: <HeroSplit />, code: HeroSplitCode },
  { id: "bento", title: "Bento Grid", description: "Asymmetric bento layout with feature cards", component: <HeroBento />, code: HeroBentoCode },
  { id: "floating-cards", title: "Floating Cards", description: "Animated floating testimonial cards", component: <HeroFloatingCards />, code: HeroFloatingCardsCode },
  { id: "stats", title: "Stats Hero", description: "Hero with integrated statistics", component: <HeroStats />, code: HeroStatsCode },
  { id: "aurora", title: "Aurora", description: "Animated aurora background effects", component: <HeroAurora />, code: HeroAuroraCode },
  { id: "glassmorphism", title: "Glassmorphism", description: "Frosted glass card overlays", component: <HeroGlassmorphism />, code: HeroGlassmorphismCode },
];

const pricingComponents = [
  { id: "simple", title: "Simple Pricing", description: "Clean two-tier pricing layout", component: <PricingSimple />, code: PricingSimpleCode },
  { id: "toggle", title: "Toggle Pricing", description: "Monthly/yearly toggle with animation", component: <PricingToggle />, code: PricingToggleCode },
  { id: "gradient", title: "Gradient Cards", description: "Vibrant gradient backgrounds", component: <PricingGradient />, code: PricingGradientCode },
  { id: "comparison", title: "Comparison Table", description: "Full feature comparison matrix", component: <PricingComparison />, code: PricingComparisonCode },
  { id: "cards", title: "Feature Cards", description: "Three-tier with feature highlights", component: <PricingCards />, code: PricingCardsCode },
  { id: "minimal", title: "Minimal", description: "Clean, distraction-free pricing", component: <PricingMinimal />, code: PricingMinimalCode },
  { id: "tiers", title: "Tiers", description: "Tiered pricing with popular badge", component: <PricingTiers />, code: PricingTiersCode },
  { id: "enterprise", title: "Enterprise", description: "Enterprise-focused with custom plan", component: <PricingEnterprise />, code: PricingEnterpriseCode },
  { id: "slider", title: "Usage Slider", description: "Dynamic pricing with usage slider", component: <PricingSlider />, code: PricingSliderCode },
  { id: "horizontal", title: "Horizontal", description: "Wide horizontal layout", component: <PricingHorizontal />, code: PricingHorizontalCode },
  { id: "dark", title: "Dark Theme", description: "Premium dark-themed pricing", component: <PricingDark />, code: PricingDarkCode },
  { id: "minimalist", title: "Minimalist", description: "Ultra-clean minimalist design", component: <PricingMinimalist />, code: PricingMinimalistCode },
];

const testimonialComponents = [
  { id: "cards", title: "Testimonial Cards", description: "Grid of testimonial cards with avatars", component: <TestimonialCards />, code: TestimonialCardsCode },
  { id: "carousel", title: "Carousel", description: "Sliding testimonial carousel", component: <TestimonialCarousel />, code: TestimonialCarouselCode },
  { id: "masonry", title: "Masonry Grid", description: "Pinterest-style masonry layout", component: <TestimonialMasonry />, code: TestimonialMasonryCode },
  { id: "spotlight", title: "Spotlight", description: "Featured testimonial with large quote", component: <TestimonialSpotlight />, code: TestimonialSpotlightCode },
  { id: "grid", title: "Grid Layout", description: "Uniform grid with hover effects", component: <TestimonialGrid />, code: TestimonialGridCode },
  { id: "minimal", title: "Minimal", description: "Clean, simple testimonials", component: <TestimonialMinimal />, code: TestimonialMinimalCode },
  { id: "video", title: "Video Testimonials", description: "Video player integration", component: <TestimonialVideo />, code: TestimonialVideoCode },
  { id: "logos", title: "Logo Wall", description: "Company logos with testimonials", component: <TestimonialLogos />, code: TestimonialLogosCode },
  { id: "stats", title: "Stats Testimonials", description: "Combined metrics and quotes", component: <TestimonialStats />, code: TestimonialStatsCode },
  { id: "marquee", title: "Marquee", description: "Infinite scrolling testimonials", component: <TestimonialMarquee />, code: TestimonialMarqueeCode },
];

const contactComponents = [
  { id: "form", title: "Contact Form", description: "Classic contact form with validation", component: <ContactForm />, code: ContactFormCode },
  { id: "split", title: "Split Layout", description: "Two-column with info and form", component: <ContactSplit />, code: ContactSplitCode },
  { id: "minimal", title: "Minimal", description: "Clean, focused contact form", component: <ContactMinimal />, code: ContactMinimalCode },
  { id: "cards", title: "Contact Cards", description: "Support options as cards", component: <ContactCards />, code: ContactCardsCode },
  { id: "map", title: "Map Integration", description: "Contact with interactive map", component: <ContactMap />, code: ContactMapCode },
  { id: "schedule", title: "Schedule Meeting", description: "Calendar-based scheduling", component: <ContactSchedule />, code: ContactScheduleCode },
  { id: "chat", title: "AI Chat Support", description: "Interactive AI chat interface", component: <ContactChat />, code: ContactChatCode },
];

const ctaComponents = [
  { id: "simple", title: "Simple CTA", description: "Clean centered call-to-action", component: <CtaSimple />, code: CtaSimpleCode },
  { id: "gradient", title: "Gradient CTA", description: "Vibrant gradient background", component: <CtaGradient />, code: CtaGradientCode },
  { id: "split", title: "Split CTA", description: "Two-column with pricing", component: <CtaSplit />, code: CtaSplitCode },
  { id: "newsletter", title: "Newsletter CTA", description: "Email signup focused", component: <CtaNewsletter />, code: CtaNewsletterCode },
  { id: "stats", title: "Stats CTA", description: "Social proof with metrics", component: <CtaStats />, code: CtaStatsCode },
  { id: "minimal", title: "Minimal CTA", description: "Inline minimal design", component: <CtaMinimal />, code: CtaMinimalCode },
  { id: "cards", title: "Cards CTA", description: "Multi-option card layout", component: <CtaCards />, code: CtaCardsCode },
  { id: "floating", title: "Floating CTA", description: "Fixed position floating bar", component: <CtaFloating />, code: CtaFloatingCode },
  { id: "image", title: "Image CTA", description: "Video/image with CTA", component: <CtaImage />, code: CtaImageCode },
  { id: "dark", title: "Dark CTA", description: "Premium dark theme CTA", component: <CtaDark />, code: CtaDarkCode },
];

const categoryTitles: Record<string, { title: string; description: string }> = {
  login: { title: "Login & Authentication", description: "Beautiful login, signup, and auth forms" },
  features: { title: "Feature Sections", description: "Showcase your product features" },
  faqs: { title: "FAQ Sections", description: "Frequently asked questions layouts" },
  footers: { title: "Footer Components", description: "Website footer designs" },
  heroes: { title: "Hero Sections", description: "Landing page hero blocks" },
  pricing: { title: "Pricing Tables", description: "Pricing and plan displays" },
  testimonials: { title: "Testimonials", description: "Social proof and reviews" },
  contact: { title: "Contact Sections", description: "Contact forms and info" },
  cta: { title: "Call to Action", description: "Conversion-focused CTA blocks" },
  miscellaneous: { title: "Miscellaneous", description: "Interactive UI elements and effects" },
};

const Components = () => {
  const [activeCategory, setActiveCategory] = useState("login");

  const getComponentsForCategory = () => {
    switch (activeCategory) {
      case "login": return loginComponents;
      case "features": return featureComponents;
      case "faqs": return faqComponents;
      case "footers": return footerComponents;
      case "heroes": return heroComponents;
      case "pricing": return pricingComponents;
      case "testimonials": return testimonialComponents;
      case "contact": return contactComponents;
      case "cta": return ctaComponents;
      case "miscellaneous": return miscellaneousComponents;
      default: return loginComponents;
    }
  };

  const components = getComponentsForCategory();
  const categoryInfo = categoryTitles[activeCategory] || categoryTitles.login;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <PlaygroundSidebar 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <SidebarInset className="flex-1">
          <PlaygroundHeader />
          <ScrollArea className="flex-1">
            <div className="p-6 md:p-8">
              {/* Category Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                    {categoryInfo.title}
                  </h1>
                  <Badge variant="secondary" className="text-xs">
                    {components.length} components
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  {categoryInfo.description}
                </p>
              </div>

              {/* Components Grid */}
              <div className="space-y-8">
                {components.map((comp) => (
                  <ComponentShowcase
                    key={comp.id}
                    title={comp.title}
                    description={comp.description}
                    code={comp.code}
                  >
                    {comp.component}
                  </ComponentShowcase>
                ))}
              </div>
            </div>
          </ScrollArea>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Components;
