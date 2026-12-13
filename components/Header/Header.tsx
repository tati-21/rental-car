'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import css from './Header.module.css';

const Header = () => {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link className={css.logo} href="/" aria-label="RentalCar home">
          Rental<span className={css.logoAccent}>Car</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className={css.navigation}>
            <li>
              <Link
                className={clsx(css.link, pathname === '/' && css.active)}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={clsx(
                  css.link,
                  pathname.startsWith('/catalog') && css.active,
                )}
                href="/catalog"
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
