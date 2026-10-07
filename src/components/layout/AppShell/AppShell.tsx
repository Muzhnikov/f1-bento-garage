'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { F1Logo } from '@/components/ui/F1Logo/F1Logo';
import ScrollToTop from '@/components/ui/ScrollToTop/ScrollToTop';
import styles from './AppShell.module.css';
import { sidebarNavItems } from './sidebar.config';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (pathname === '/') {
    return children;
  }

  return (
    <div className={styles.shell}>
      <button
        className={styles.mobileToggle}
        type='button'
        onClick={() => setIsSidebarOpen((current) => !current)}
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside
        className={
          isSidebarOpen
            ? `${styles.sidebar} ${styles.sidebarOpen}`
            : styles.sidebar
        }
      >
        <div className={styles.logoPanel}>
          <F1Logo className={styles.logo} />
          <Link href='/' className={styles.brandText} aria-label='Bento home'>
            BENTO
          </Link>
        </div>

        <nav className={styles.nav}>
          {sidebarNavItems.map(({ href, icon: Icon, label }) => {
            const sectionRoot = `/${href.split('/')[1]}`;
            const isActive =
              pathname === sectionRoot ||
              pathname.startsWith(`${sectionRoot}/`);

            return (
              <Link
                key={label}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={isActive ? styles.navItemActive : styles.navItem}
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <nav className={styles.socials}>
          <Link
            href='https://github.com/Muzhnikov'
            className={styles.socialLink}
            target='_blank'
            title='GitHub'
            aria-label='GitHub'
          >
            <svg
              width='24'
              height='24'
              viewBox='0 0 98 96'
              fill='currentColor'
              aria-hidden='true'
              focusable='false'
            >
              <g clipPath='url(#github-icon-clip)'>
                <path d='M41.4395 69.3848C28.8066 67.8535 19.9062 58.7617 19.9062 46.9902C19.9062 42.2051 21.6289 37.0371 24.5 33.5918C23.2559 30.4336 23.4473 23.7344 24.8828 20.959C28.7109 20.4805 33.8789 22.4902 36.9414 25.2656C40.5781 24.1172 44.4062 23.543 49.0957 23.543C53.7852 23.543 57.6133 24.1172 61.0586 25.1699C64.0254 22.4902 69.2891 20.4805 73.1172 20.959C74.457 23.543 74.6484 30.2422 73.4043 33.4961C76.4668 37.1328 78.0937 42.0137 78.0937 46.9902C78.0937 58.7617 69.1934 67.6621 56.3691 69.2891C59.623 71.3945 61.8242 75.9883 61.8242 81.252L61.8242 91.2051C61.8242 94.0762 64.2168 95.7031 67.0879 94.5547C84.4102 87.9512 98 70.6289 98 49.1914C98 22.1074 75.9883 6.69539e-07 48.9043 4.309e-07C21.8203 1.92261e-07 -1.9479e-07 22.1074 -4.3343e-07 49.1914C-6.20631e-07 70.4375 13.4941 88.0469 31.6777 94.6504C34.2617 95.6074 36.75 93.8848 36.75 91.3008L36.75 83.6445C35.4102 84.2188 33.6875 84.6016 32.1562 84.6016C25.8398 84.6016 22.1074 81.1563 19.4277 74.7441C18.375 72.1602 17.2266 70.6289 15.0254 70.3418C13.877 70.2461 13.4941 69.7676 13.4941 69.1934C13.4941 68.0449 15.4082 67.1836 17.3223 67.1836C20.0977 67.1836 22.4902 68.9063 24.9785 72.4473C26.8926 75.2227 28.9023 76.4668 31.2949 76.4668C33.6875 76.4668 33.6875 75.6055 37.4199 73.4043C39.0469 71.7773 40.291 70.3418 41.4395 69.3848Z' />
              </g>
              <defs>
                <clipPath id='github-icon-clip'>
                  <rect width='98' height='96' />
                </clipPath>
              </defs>
            </svg>
          </Link>

          <Link
            href='https://t.me/artemm04'
            className={styles.socialLink}
            target='_blank'
            title='Telegram'
            aria-label='Telegram'
          >
            <svg
              width='24'
              height='24'
              viewBox='45 62 140 118'
              fill='currentColor'
              aria-hidden='true'
              focusable='false'
            >
              <path d='M81.486 130.178 52.2 120.636s-3.5-1.42-2.373-4.64c.232-.664.7-1.229 2.1-2.2 6.489-4.523 120.106-45.36 120.106-45.36s3.208-1.081 5.1-.362a2.766 2.766 0 0 1 1.885 2.055 9.357 9.357 0 0 1 .254 2.585c-.009.752-.1 1.449-.169 2.542-.692 11.165-21.4 94.493-21.4 94.493s-1.239 4.876-5.678 5.043a8.13 8.13 0 0 1-5.925-2.292c-8.711-7.493-38.819-27.727-45.472-32.177a1.27 1.27 0 0 1-.546-.9c-.093-.469.417-1.05.417-1.05s52.426-46.6 53.821-51.492c.108-.379-.3-.566-.848-.4-3.482 1.281-63.844 39.4-70.506 43.607a3.21 3.21 0 0 1-1.48.09Z' />
            </svg>
          </Link>
        </nav>
      </aside>

      {isSidebarOpen && (
        <button
          className={styles.backdrop}
          type='button'
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={styles.content}>{children}</div>
      <ScrollToTop mobilePaths={['*']} desktopPaths={['/races']} />
    </div>
  );
}
