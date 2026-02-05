import { motion } from 'framer-motion';
import logoIcon from '@/assets/logo-icon.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  animate?: boolean;
}

const Logo = ({ size = 'md', showText = true, animate = true }: LogoProps) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  };

  return (
    <motion.div
      className="flex items-center gap-3"
      initial={animate ? { opacity: 0, y: -10 } : undefined}
      animate={animate ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <motion.img
        src={logoIcon}
        alt="Aqua Sprinkle"
        className={`${sizeClasses[size]} w-auto object-contain`}
        whileHover={{ scale: 1.05, rotate: 2 }}
        transition={{ type: 'spring', stiffness: 300 }}
      />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`text-display-wide ${textSizes[size]} text-foreground font-bold tracking-[0.2em]`}>
            AQUA
          </span>
          <span className={`${textSizes[size]} text-primary font-light tracking-[0.15em]`}>
            Sprinkle
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default Logo;
