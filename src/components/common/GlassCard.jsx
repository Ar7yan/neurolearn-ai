import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const GlassCard = ({
  children,
  className,
  hover = true,
  glow = false,
  as: Component = 'div',
  ...props
}) => {
  const MotionComponent = motion[Component] || motion.div;

  return (
    <MotionComponent
      className={cn(
        'glass-card p-6',
        glow && 'glow-purple',
        className
      )}
      whileHover={
        hover
          ? { y: -4, transition: { duration: 0.25, ease: 'easeOut' } }
          : undefined
      }
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default GlassCard;