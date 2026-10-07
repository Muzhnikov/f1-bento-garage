import {
  CalendarDays,
  CircleUserRound,
  Globe2,
  House,
  Users,
} from 'lucide-react';

export const sidebarNavItems = [
  {
    label: 'Home',
    href: '/',
    icon: House,
  },
  {
    label: 'Teams',
    href: '/teams/redbull',
    icon: Users,
  },
  {
    label: 'Drivers',
    href: '/drivers',
    icon: CircleUserRound,
  },
  {
    label: 'Races',
    href: '/races',
    icon: CalendarDays,
  },
  {
    label: 'Globe',
    href: '/globe',
    icon: Globe2,
  },
] as const;
