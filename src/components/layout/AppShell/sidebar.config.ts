import { CalendarDays, House, Users } from 'lucide-react';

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
] as const;
