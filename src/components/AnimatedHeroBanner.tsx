import React from 'react';
import { ArrowLeft, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedTextCard from './AnimatedTextCard';

interface AnimatedHeroBannerProps {
  backgroundImage: string;
  backgroundAlt: string;
  icon?: LucideIcon;
  iconText?: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaAction?: () => void;
  showBackButton?: boolean;
  backAction?: () => void;
  backText?: string;
  alignment?: 'left' | 'center' | 'right';
  textColor?: 'white' | 'dark';
  backgroundOpacity?: 'light' | 'medium' | 'dark';
  height?: string;
  children?: React.ReactNode;
}

const AnimatedHeroBanner: React.FC<AnimatedHeroBannerProps> = ({
  backgroundImage,
  backgroundAlt,
  icon,
  iconText,
  title,
  subtitle,
  description,
  ctaText,
  ctaAction,
  showBackButton = false,
  backAction,
  backText = "Back",
  alignment = 'center',
  textColor = 'white',
  backgroundOpacity = 'medium',
  height = '95vh',
  children
}) => {
  return (
    <section className={`relative overflow-hidden`} style={{ height }}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={backgroundImage}
          alt={backgroundAlt}
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-black/30"></div>
      </div>

      {/* Back Button */}
      {showBackButton && backAction && (
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={backAction}
            variant="outline"
            className="border-white/30 text-white hover:bg-white hover:text-primary backdrop-blur-lg bg-white/10 transition-all duration-500 font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            {backText}
          </Button>
        </div>
      )}

      {/* Floating Animation Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className={`flex ${alignment === 'center' ? 'justify-center' : alignment === 'right' ? 'justify-end' : 'justify-start'}`}>
            <AnimatedTextCard
              icon={icon}
              iconText={iconText}
              title={title}
              subtitle={subtitle}
              description={description}
              ctaText={ctaText}
              ctaAction={ctaAction}
              alignment={alignment}
              textColor={textColor}
              backgroundOpacity={backgroundOpacity}
              delay={1500}
            />
          </div>
          
          {/* Additional custom content */}
          {children}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 lg:right-12 animate-bounce z-20">
        <div className="flex flex-col items-center gap-2 text-white/80">
          <div className="w-6 h-10 border border-white/50 rounded-full flex justify-center">
            <div className="w-0.5 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
          <span className="text-xs uppercase tracking-wider font-light">Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default AnimatedHeroBanner;