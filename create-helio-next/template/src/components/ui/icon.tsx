import { Icon as IconifyIcon } from '@iconify/react';
import { cn } from '@/lib/utils';

interface IconProps {
  icon: string;
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

export function Icon({ icon, className, size = 16, style }: IconProps) {
  return (
    <IconifyIcon
      icon={icon}
      width={size}
      height={size}
      className={cn('shrink-0', className)}
      style={style}
    />
  );
}
