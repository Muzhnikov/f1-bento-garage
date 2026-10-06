import { CalendarDays, CircleUserRound, House, Users } from 'lucide-react';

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
    label: 'Races',
    href: '/races',
    icon: CalendarDays,
  },
  {
    label: 'Drivers',
    href: '/drivers',
    icon: CircleUserRound,
  },
] as const;
