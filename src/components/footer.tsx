import Image from 'next/image';
import Link from 'next/link';
import { InfiniteSlider } from './ui/infinite-slider';

const logos = [
    { src: '/abstrabit.svg', alt: 'Abstrabit' },
    { src: '/Aien.png', alt: 'Aien' },
    { src: '/Bleu Technology White logo.png', alt: 'Bleu Technology' },
    { src: '/CaliforniaBurrito.png', alt: 'California Burrito' },
    { src: '/ChartMate_Logo.png', alt: 'ChartMate' },
    { src: '/complianceHelp.png', alt: 'ComplianceHelp' },
    { src: '/fastsale.png', alt: 'Fastsale' },
    { src: '/Karmikh.png', alt: 'Karmikh' },
    { src: '/Lasica_logo.png', alt: 'Lasica' },
    { src: '/macu_logo.svg', alt: 'Macu' },
    { src: '/Mastering_The_Mix_Logo.png', alt: 'Mastering The Mix' },
    { src: '/meetmagic.png', alt: 'Meetmagic' },
    { src: '/Mendocilla_Law.png', alt: 'Mendocilla Law' },
    { src: '/nephos.svg', alt: 'Nephos' },
    { src: '/Ogden_Clinic_Logo.png', alt: 'Ogden Clinic' },
    { src: '/Pompeii3.png', alt: 'Pompeii3' },
    { src: '/Pompeii3.svg', alt: 'Pompeii3' },
    { src: '/Pompeii_logo.png', alt: 'Pompeii' },
    { src: '/resilience.svg', alt: 'Resilience' },
    { src: '/Sapyen-Logo.svg', alt: 'Sapyen' },
    { src: '/T2G_Logo.png', alt: 'T2G' },
    { src: '/voyagePro.png', alt: 'VoyagePro' },
    { src: '/YogYatra.png', alt: 'YogYatra' },
];

const LogoItem = ({ src, alt }: { src: string; alt: string }) => (
    <div className="flex-shrink-0 w-auto h-20 flex items-center justify-center p-4 rounded-lg bg-muted/20">
        <Image
            src={src}
            alt={alt}
            width={120}
            height={60}
            className="object-contain max-h-full max-w-full transition-all duration-300"
            data-ai-hint="logo"
        />
    </div>
);

export default function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border/50">
      <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-foreground">Trusted by Industry Leaders</h3>
          <p className="text-muted-foreground mt-2">Powering AI innovation for forward-thinking companies.</p>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10"></div>
            <InfiniteSlider gap={40} duration={40} className="w-full">
              {logos.map((logo, index) => (
                <LogoItem key={index} src={logo.src || logo.src_dark!} alt={logo.alt} />
              ))}
            </InfiniteSlider>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Abstrabit. All Rights Reserved.</p>
          <div className="flex justify-center flex-wrap gap-x-4 gap-y-2 mt-4">
            <Link href="/methodology" className="hover:text-primary">Methodology</Link>
            <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-primary">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
