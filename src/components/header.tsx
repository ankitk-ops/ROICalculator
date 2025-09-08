import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { TalkToExpertDialog } from './talk-to-expert-dialog';

const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
        <path d="M50 0L100 28.87V86.6L50 115.47L0 86.6V28.87L50 0Z" fill="currentColor" fillOpacity="0.2"/>
        <path d="M50 19.25L83.3 38.4V76.8L50 96L16.7 76.8V38.4L50 19.25Z" fill="currentColor"/>
    </svg>
)

export default function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b border-border/50 bg-card/50 sticky top-0 z-40 backdrop-blur-sm">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="text-xl md:text-2xl font-bold text-foreground">
            Abstrabit ROI Vision
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <TalkToExpertDialog />
        </div>
      </div>
    </header>
  );
}
