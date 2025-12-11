import Icon from '@/components/ui/AppIcon';
import AboutSectionClient from './AboutSectionClient';

interface AboutSectionProps {
  className?: string;
}

export default function AboutSection({ className = '' }: AboutSectionProps) {
  return <AboutSectionClient className={className} />;
}