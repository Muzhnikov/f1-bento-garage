import { CalendarDays, Globe2, House, Users } from 'lucide-react';

export const sidebarNavItems = [
  {
    label: 'Home',
    href: '/home',
    icon: House,
  },
  {
    label: 'Teams',
    href: '/teams/redbull',
    icon: Users,
  },
  {
    label: 'Races',
    href: '/races',
    icon: CalendarDays,
  },
  {
    label: 'Globe',
    href: '/races/globe',
    icon: Globe2,
  },
] as const;
