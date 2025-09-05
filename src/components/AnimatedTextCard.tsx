import React, { useEffect, useState } from 'react';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnimatedTextCardProps {
  icon?: LucideIcon;
  iconText?: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaAction?: () => void;
  alignment?: 'left' | 'center' | 'right';
  delay?: number;
  textColor?: 'white' | 'dark';
  backgroundOpacity?: 'light' | 'medium' | 'dark';
}

const AnimatedTextCard: React.FC<AnimatedTextCardProps> = ({
  icon: Icon,
  iconText,
  title,
  subtitle,
  description,
  ctaText,
  ctaAction,
  alignment = 'center',
  delay = 1500,
  textColor = 'white',
  backgroundOpacity = 'medium'
}) => {
  const [textState, setTextState] = useState<'entering' | 'visible' | 'exiting' | 'hidden'>('hidden');

  useEffect(() => {
    console.log('Setting up animated text card with delay:', delay);
    
    const animationCycle = () => {
      console.log('Starting text card animation cycle');
      
      // Initial delay: let background load first (1.5s)
      setTimeout(() => {
        console.log('Text card entering from right');
        setTextState('entering');
        
        // Enter phase: slide in from right (0.6s)  
        setTimeout(() => {
          console.log('Text card now visible');
          setTextState('visible');
        }, 600);
        
        // Visible phase: stay visible in center (3s)
        setTimeout(() => {
          console.log('Text card starting exit to left');
          setTextState('exiting');
        }, 3600);
        
        // Exit phase: slide out to left (0.6s)
        setTimeout(() => {
          console.log('Text card fully hidden');
          setTextState('hidden');
        }, 4200);
        
        // Hidden phase: stay hidden for 2.3s before next cycle
        
      }, delay);
    };
    
    // Start first cycle
    animationCycle();
    
    // Repeat every 8 seconds (matching home banner timing)
    const interval = setInterval(animationCycle, 8000);
    
    return () => {
      console.log('Cleaning up animated text card');
      clearInterval(interval);
    };
  }, [delay]);

  const getBackgroundOpacity = () => {
    switch (backgroundOpacity) {
      case 'light':
        return 'bg-black/20 sm:bg-black/15';
      case 'dark':
        return 'bg-black/60 sm:bg-black/50';
      default:
        return 'bg-black/30 sm:bg-black/25';
    }
  };

  const getTextColorClass = () => {
    return textColor === 'white' ? 'text-white' : 'text-gray-900';
  };

  const getAlignmentClass = () => {
    switch (alignment) {
      case 'left':
        return 'text-left justify-start';
      case 'right':
        return 'text-right justify-end';
      default:
        return 'text-center justify-center';
    }
  };

  return (
    <div className={`w-full flex ${getAlignmentClass()} px-4 sm:px-0`}>
      <div className={`
        relative w-full max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl
        transform transition-all duration-700 ease-in-out
        ${textState === 'entering' ? 'translate-x-full opacity-0 scale-95' : 
          textState === 'visible' ? 'translate-x-0 opacity-100 scale-100' :
          textState === 'exiting' ? '-translate-x-full opacity-0 scale-95' : 
          'translate-x-full opacity-0 scale-95'}
      `}>
        {/* Semi-transparent Card Background - Mobile responsive */}
        <div className={`${getBackgroundOpacity()} rounded-lg p-3 sm:p-4 md:p-6 lg:p-8 border border-white/15 shadow-2xl text-center`}>
          
          {/* Icon Badge - Mobile responsive */}
          {Icon && iconText && (
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-black/20 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/30 mb-3 sm:mb-4">
              <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              <span className="text-xs font-semibold text-white">{iconText}</span>
            </div>
          )}
          
          {/* Main Title - Mobile responsive typography */}
          <h1 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 leading-tight ${getTextColorClass()} tracking-tight`} style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 16px rgba(0,0,0,0.6)' }}>
            {title}
          </h1>
          
          {/* Subtitle - Mobile responsive */}
          {subtitle && (
            <h2 className={`text-sm sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-3 md:mb-4 lg:mb-6 ${getTextColorClass()} font-medium`} style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.9), 0 0 12px rgba(0,0,0,0.7)' }}>
              {subtitle}
            </h2>
          )}
          
          {/* Description - Mobile responsive */}
          {description && (
            <p className={`text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4 md:mb-6 lg:mb-8 ${textColor === 'white' ? 'text-white font-medium' : 'text-gray-700'} leading-relaxed`} style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.6)' }}>
              {description}
            </p>
          )}
          
          {/* CTA Button - Mobile responsive */}
          {ctaText && ctaAction && (
            <Button 
              size="default"
              className={`${textColor === 'white' 
                ? 'bg-white text-primary hover:bg-gray-50' 
                : 'bg-primary text-white hover:bg-primary/90'
              } px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 text-xs sm:text-sm lg:text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl rounded-sm uppercase tracking-wide border-0 group`}
              onClick={ctaAction}
            >
              {ctaText}
              <ChevronRight className="ml-1 sm:ml-1.5 md:ml-2 lg:ml-3 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedTextCard;